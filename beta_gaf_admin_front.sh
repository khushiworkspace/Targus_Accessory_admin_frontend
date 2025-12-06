#!/bin/bash


set -e  # Exit script if any command fails 

# Git Pull
echo "git pull"
ssh -o StrictHostKeyChecking=no azureuser@20.57.168.234 'cd /home/azureuser/targus-gaf-admin-front/ && git pull'



# # Deploy to EC2 stage
echo "Deploying to EC2"
ssh -o StrictHostKeyChecking=no azureuser@20.57.168.234 'cd /home/azureuser/targus-gaf-admin-front/ && source /home/azureuser/.nvm/nvm.sh && nvm use 18.16.1 && /home/azureuser/.nvm/versions/node/v18.16.1/bin/npm install'
ssh -o StrictHostKeyChecking=no azureuser@20.57.168.234 'cd /home/azureuser/targus-gaf-admin-front/ && source /home/azureuser/.nvm/nvm.sh && nvm use 18.16.1 && /home/azureuser/.nvm/versions/node/v18.16.1/bin/npm run build'

#pm2 restart 
ssh -o StrictHostKeyChecking=no azureuser@20.57.168.234 'source /home/azureuser/.nvm/nvm.sh && nvm use 18.16.1 && /home/azureuser/.nvm/versions/node/v18.16.1/bin/pm2 restart 0'

echo "Pipeline executed successfully"