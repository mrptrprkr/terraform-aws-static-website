# Terraform AWS Static Website Infrastructure

This project provisions and deploys a production-style static website infrastructure on AWS using Terraform.

The infrastructure powers the live Ace Web Curator website and demonstrates Infrastructure as Code (IaC), cloud networking, DNS configuration, HTTPS implementation, CDN delivery, and secure static hosting using AWS services.

---

# Live Website

https://www.acewebcurator.co.uk

---

# Project Overview

The objective of this project was to design and deploy a fully serverless, scalable and secure static website hosting solution on AWS using Terraform.

The infrastructure was built to follow modern AWS and Terraform practices, including secure S3 access, HTTPS enforcement, CloudFront CDN integration, DNS automation, and automated cache invalidation.

The deployment uses Infrastructure as Code principles to ensure repeatability, maintainability, and version-controlled infrastructure management.

---

# Technologies Used

- Terraform
- AWS
- Amazon S3
- Amazon CloudFront
- Amazon Route 53
- AWS Certificate Manager (ACM)
- Git
- GitHub

---

# AWS Services Used

| Service | Purpose |
|---|---|
| Amazon S3 | Static website file storage |
| Amazon CloudFront | CDN and HTTPS content delivery |
| AWS ACM | SSL/TLS certificate management |
| Amazon Route 53 | DNS and domain management |
| Terraform | Infrastructure provisioning and automation |

---

# Features

- Fully serverless website hosting
- HTTPS enabled using ACM certificates
- CloudFront CDN integration
- Route 53 DNS automation
- Root domain redirect to WWW subdomain
- Secure S3 bucket access using Origin Access Control (OAC)
- Automatic CloudFront cache invalidation
- S3 bucket versioning enabled
- Lifecycle rules for previous object versions
- Infrastructure fully managed through Terraform
- Multi-provider AWS configuration for ACM certificate deployment

---

# Architecture Overview

```text
User
  ↓
Route 53
  ↓
CloudFront
  ↓
S3 Bucket