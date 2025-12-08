### Link for custom domain name:
https://me.andriibahrii.click/
https://d1u4m3xrtxn3ee.cloudfront.net/

# Static Website Deployment on AWS — Summary Steps

## 1. Create S3 Bucket
- Created an S3 bucket.
- Enabled static website hosting.
- Uploaded website files (HTML, CSS, JS, images).

## 2. Create CloudFront Distribution
- Set S3 bucket as the origin.
- Configured `index.html` as default root object.
- Added Alternate Domain Name: `me.andriibahrii.click`.
- Attached custom SSL certificate (ACM).

## 3. Request SSL Certificate in ACM
- Requested certificate for `me.andriibahrii.click`.
- Validated via DNS.
- Created in **us-east-1** as required by CloudFront.

## 4. Purchase Domain
- Registered domain `andriibahrii.click` via Route 53.

## 5. Configure Route 53 DNS
- Created Hosted Zone for the domain.
- Added **A record (Alias)** pointing to CloudFront distribution.
- Waited for DNS propagation.

## Result
Static site fully deployed using:
**Route 53 → CloudFront → S3** with HTTPS and custom domain.
