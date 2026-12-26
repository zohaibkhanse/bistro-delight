# ==============================================================================
# File:        variables.tf (Bistro-Delight Infrastructure)
# Purpose:     Declares input variables consumed by main.tf for region
#              selection, SSH key/firewall settings, and per-environment EC2
#              sizing.
# ==============================================================================

# Target AWS region where the VPC lookup, SSM AMI query, IAM resources,
# and EC2 instances are provisioned.
variable "aws_region" {
  description = "AWS region for Bistro Delight infrastructure"
  type        = string
  default     = "us-east-2" # Matches the Bistro-Delight S3 backup & EC2 setup
}

# Local filesystem path to the SSH public key imported into aws_key_pair.
# Supports ~ expansion via pathexpand() in main.tf.
variable "public_key_path" {
  description = "Path to the existing EC2 public SSH key"
  type        = string
  default     = "~/.ssh/ec2_rsa_key.pub"
}

# Restricts TCP/22 ingress in aws_security_group.project_sg.
# No default is set so callers must explicitly supply an IPv4 CIDR (e.g., "203.0.113.10/32").
variable "ssh_allowed_cidr" {
  description = "Public IP allowed to connect over SSH"
  type        = string
}

# Map of environment names to EC2 sizing parameters; drives for_each on
# aws_instance.environment (creates Bistro-Development, Bistro-Staging, Bistro-Production).
variable "environments" {
  description = "Configuration for the three EC2 environments"

  # Each map entry must specify an EC2 instance class and root gp3 volume size (GB)
  type = map(object({
    instance_type = string
    disk_size     = number
  }))

  default = {
    Development = {
      instance_type = "t3.small"
      disk_size     = 15 # Smaller root volume for dev containers and logs
    }

    Staging = {
      instance_type = "t3.small"
      disk_size     = 20
    }

    Production = {
      instance_type = "t3.small"
      disk_size     = 20
    }
  }
}
