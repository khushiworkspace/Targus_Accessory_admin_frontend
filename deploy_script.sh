#!/bin/bash


set -e  # Exit script if any command fails 


# Frontend building 
echo "Frontend building stage"
npm install
npm run build

# Zipping the required files 
echo "Zipping the required files"
#zip -r -q /tmp/gaf-admin-front.zip build
tar -czf /tmp/gaf-admin-front.tar.gz build

# Deploy to EC2 stage
echo "Deploying to EC2"
scp /tmp/gaf-admin-front.tar.gz azureuser@20.9.176.104:/home/azureuser/targus-gaf-admin-front
ssh -o StrictHostKeyChecking=no azureuser@20.9.176.104 'cd /home/azureuser/targus-gaf-admin-front/ && rm -rf /home/azureuser/targus-gaf-admin-front/build && tar -xzf gaf-admin-front.tar.gz'
ssh -o StrictHostKeyChecking=no azureuser@20.9.176.104 'source /home/azureuser/.nvm/nvm.sh && nvm use 18.16.1 && /home/azureuser/.nvm/versions/node/v18.16.1/bin/pm2 restart 0'

echo "Pipeline executed successfully"
