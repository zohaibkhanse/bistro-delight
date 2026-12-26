
output "instance_details" {
  description = "Details of the three EC2 environments"

  value = {
    for environment, instance in aws_instance.environment :
    environment => {
      instance_id = instance.id
      public_ip   = instance.public_ip
      private_ip  = instance.private_ip
      public_dns  = instance.public_dns
    }
  }
}
