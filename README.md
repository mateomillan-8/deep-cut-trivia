# Deep Cut Trivia on Azure

**Live URLs**
- Dev: https://app-webapp-dev-9imoj.azurewebsites.net
- Prod: https://app-webapp-prod-7n6l9.azurewebsites.net

Rare-answer trivia game (7 prompts, 25 seconds each, rarer correct answers score more), deployed to Azure App Service with Terraform. Dev runs on F1, prod on B1.

## 1. Check locally
```bash
terraform fmt
terraform init
terraform validate
cd app && ENVIRONMENT=local node server.js   # open http://localhost:8080
```

## 2. Push to GitHub
```bash
git add .
git commit -m "Add Deep Cut app and Terraform configuration"
git branch -M main
git push -u origin main
```

## 3. Sign in to Azure
```bash
az login
az account set --subscription "Azure for Students"
export ARM_SUBSCRIPTION_ID=$(az account show --query id -o tsv)
# PowerShell: $env:ARM_SUBSCRIPTION_ID = az account show --query id -o tsv
```
Set `location` in both `environments/*.tfvars` to a region your policy allows (for example `eastus2`).

## 4. Deploy dev
```bash
terraform workspace select -or-create dev
terraform plan -var-file=environments/dev.tfvars -out=dev.tfplan
terraform apply dev.tfplan

cd app && zip -r ../app.zip . && cd ..
# PowerShell: Compress-Archive -Path app\* -DestinationPath app.zip -Force
az webapp deploy --resource-group $(terraform output -raw resource_group_name) \
  --name $(terraform output -raw web_app_name) --src-path app.zip --type zip
terraform output web_app_url    # page header shows "Environment: dev"
```

## 5. Promote to prod
```bash
terraform workspace select -or-create prod
terraform plan -var-file=environments/prod.tfvars -out=prod.tfplan
terraform apply prod.tfplan
az webapp deploy --resource-group $(terraform output -raw resource_group_name) \
  --name $(terraform output -raw web_app_name) --src-path app.zip --type zip
```

## 6. Tear down (B1 uses credit hourly)
```bash
terraform workspace select prod && terraform destroy -var-file=environments/prod.tfvars
terraform workspace select dev  && terraform destroy -var-file=environments/dev.tfvars
```

Health check: `/health` returns `{"status":"ok","environment":"dev"}`.
