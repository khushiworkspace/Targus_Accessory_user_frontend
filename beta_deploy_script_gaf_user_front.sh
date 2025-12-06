#!/bin/bash


set -e  # Exit script if any command fails 

# Git Pull
echo "git pull"
ssh -o StrictHostKeyChecking=no azureuser@20.120.168.35 'cd /home/azureuser/targus-gaf-user-front/ && git pull'



# # Deploy to EC2 stage
echo "Deploying to EC2"
ssh -o StrictHostKeyChecking=no azureuser@20.120.168.35 'cd /home/azureuser/targus-gaf-user-front/ && source /home/azureuser/.nvm/nvm.sh && nvm use 18.16.0 && /home/azureuser/.nvm/versions/node/v18.16.0/bin/npm install'
ssh -o StrictHostKeyChecking=no azureuser@20.120.168.35 'cd /home/azureuser/targus-gaf-user-front/ && source /home/azureuser/.nvm/nvm.sh && nvm use 18.16.0 && /home/azureuser/.nvm/versions/node/v18.16.0/bin/npm run build'

#pm2 restart 
ssh -o StrictHostKeyChecking=no azureuser@20.120.168.35 'source /home/azureuser/.nvm/nvm.sh && nvm use 18.16.0 && /home/azureuser/.nvm/versions/node/v18.16.0/bin/pm2 restart 0'

echo "Pipeline executed successfully"
 