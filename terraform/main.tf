# ==============================================================================
# File:        main.tf (Bistro-Delight Infrastructure)
# Purpose:     Provisions a shared SSH key pair, security group, IAM instance
#              profile (for AWS Systems Manager), and multiple independent
#              Ubuntu 24.04 LTS EC2 instances inside the default VPC.
# Required Inputs:
#   - var.aws_region       : Target AWS region (e.g., us-east-2)
#   - var.public_key_path  : Path to local SSH public key file
#   - var.ssh_allowed_cidr : CIDR block permitted for TCP/22 SSH access
#   - var.environments     : Map of environment configs (instance_type, disk_size)
# ==============================================================================

terraform {
  # Enforce Terraform CLI 1.6.0+ for consistent state and language features
  required_version = ">= 1.6.0"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 6.0" # Pin to AWS provider 6.x minor/patch releases
    }
  }
}

# Configure the AWS provider using the caller-supplied region variable
provider "aws" {
  region = var.aws_region
}

# ------------------------------------------------------------------------------
# Data Sources (Existing AWS Resources & AMI Lookup)
# ------------------------------------------------------------------------------

# Look up the account's default VPC in the selected region
data "aws_vpc" "default" {
  default = true
}

# Retrieve all subnet IDs belonging to the default VPC
data "aws_subnets" "default" {
  filter {
    name   = "vpc-id"
    values = [data.aws_vpc.default.id]
  }
}

# Query Canonical's public SSM parameter for the latest Ubuntu 24.04 LTS AMI
data "aws_ssm_parameter" "ubuntu_ami" {
  name = "/aws/service/canonical/ubuntu/server/24.04/stable/current/amd64/hvm/ebs-gp3/ami-id"
}

# ------------------------------------------------------------------------------
# Access & Network Security
# ------------------------------------------------------------------------------

# Import the local SSH public key into EC2 for emergency/direct key login
resource "aws_key_pair" "project_key" {
  key_name   = "bistro-delight-terraform-key"
  public_key = file(pathexpand(var.public_key_path)) # Expand ~ before reading

  tags = {
    Project = "Bistro-Delight"
  }
}

# Shared firewall rules for all Bistro-Delight environment instances
resource "aws_security_group" "project_sg" {
  name        = "bistro-delight-terraform-sg"
  description = "Security group for Bistro Delight environments"
  vpc_id      = data.aws_vpc.default.id

  # Restrict SSH strictly to the administrator's CIDR rather than 0.0.0.0/0
  ingress {
    description = "SSH from administrator IP"
    from_port   = 22
    to_port     = 22
    protocol    = "tcp"
    cidr_blocks = [var.ssh_allowed_cidr]
  }

  # Allow public HTTP (typically used for ACME challenges and 301->443 redirect)
  ingress {
    description = "HTTP"
    from_port   = 80
    to_port     = 80
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  # Allow public HTTPS traffic for web/API/reverse-proxy endpoints
  ingress {
    description = "HTTPS"
    from_port   = 443
    to_port     = 443
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  # Allow all outbound traffic (package updates, container pulls, S3 backups, SSM)
  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }

  tags = {
    Project = "Bistro-Delight"
  }
}

# ------------------------------------------------------------------------------
# IAM Role & Instance Profile (Systems Manager Access)
# ------------------------------------------------------------------------------

# IAM role that EC2 instances can assume to communicate with AWS SSM
resource "aws_iam_role" "ec2_ssm_role" {
  name = "BistroTerraformEC2SSMRole"

  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Effect = "Allow"
      Principal = {
        Service = "ec2.amazonaws.com"
      }
      Action = "sts:AssumeRole"
    }]
  })
}

# Attach AWS-managed core SSM policy (enables Session Manager & Run Command)
resource "aws_iam_role_policy_attachment" "ssm_core" {
  role       = aws_iam_role.ec2_ssm_role.name
  policy_arn = "arn:aws:iam::aws:policy/AmazonSSMManagedInstanceCore"
}

# Wrap the IAM role in an instance profile so it can be attached to EC2
resource "aws_iam_instance_profile" "ec2_profile" {
  name = "BistroTerraformEC2InstanceProfile"
  role = aws_iam_role.ec2_ssm_role.name
}

# ------------------------------------------------------------------------------
# Compute Instances
# ------------------------------------------------------------------------------

# Provision one EC2 instance per entry in var.environments (e.g., dev, staging, prod)
resource "aws_instance" "environment" {
  for_each = var.environments

  ami           = data.aws_ssm_parameter.ubuntu_ami.value
  instance_type = each.value.instance_type
  key_name      = aws_key_pair.project_key.key_name

  # Note: Pins all environments to the first returned subnet; consider per-env
  # subnet selection or multi-AZ placement for higher availability.
  subnet_id                   = data.aws_subnets.default.ids[0]
  associate_public_ip_address = true

  vpc_security_group_ids = [
    aws_security_group.project_sg.id
  ]

  iam_instance_profile = aws_iam_instance_profile.ec2_profile.name

  # Encrypted gp3 root EBS volume sized per environment; cleaned up on destroy
  root_block_device {
    volume_size           = each.value.disk_size
    volume_type           = "gp3"
    encrypted             = true
    delete_on_termination = true
  }

  tags = {
    Name        = "Bistro-${each.key}"
    Project     = "Bistro-Delight"
    Environment = each.key
    ManagedBy   = "Terraform"
  }
}
