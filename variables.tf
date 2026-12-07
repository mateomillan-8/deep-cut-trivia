variable "project" {
  type        = string
  default     = "webapp"
  description = "Short project name used in resource names."
  validation {
    condition     = can(regex("^[a-z0-9]{3,10}$", var.project))
    error_message = "project must be 3-10 lowercase letters or numbers."
  }
}

variable "environment" {
  type = string
  validation {
    condition     = contains(["dev", "prod"], var.environment)
    error_message = "environment must be dev or prod."
  }
}

variable "location" {
  type        = string
  description = "Azure region allowed by your subscription policy, e.g. eastus2."
}

variable "app_service_sku" {
  type    = string
  default = "F1"
}

variable "log_retention_days" {
  type    = number
  default = 30
}

variable "enable_sql" {
  type    = bool
  default = false
}

variable "enable_postgres" {
  type    = bool
  default = false
}
