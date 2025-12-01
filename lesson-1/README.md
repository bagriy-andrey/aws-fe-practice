### Here is link to instance:
https://fw-bucket-l1-b2.s3.us-east-1.amazonaws.com/index.html

### Added policy:

<pre> 
{ 
    "Version": "2012-10-17", 
    "Statement": [ 
        { 
            "Sid": "Statement1",
            "Effect": "Allow",
            "Principal": "*",
            "Action": "s3:GetObject",
            "Resource": "arn:aws:s3:::fw-bucket-l1-b2/*"
        }
    ] 
}
</pre>
