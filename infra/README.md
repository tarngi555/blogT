# BlogT AWS infrastructure

Python AWS CDK v2 deploys the existing `../Website` static files to a private S3 bucket and serves them through CloudFront HTTPS. Origin Access Control grants CloudFront permission to read the bucket. Public bucket access is blocked; S3 website hosting is disabled.

## Deploy

Prerequisites: Python 3.10+, a supported Node.js version, AWS CDK CLI (`npm install -g aws-cdk`), and AWS credentials with deployment permissions.

Run from this directory:

```sh
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cdk synth
cdk bootstrap
cdk diff
cdk deploy
```

Use the `WebsiteURL` output to open the site. Redeploy after editing website files; deployment invalidates the CloudFront cache. Assets exclude Git metadata and macOS metadata. This supports static HTML/CSS/JavaScript only; server-side code requires additional services.

`prune=False` preserves files removed from the source directory; remove obsolete S3 objects explicitly if needed. The bucket and its contents are retained when the stack is deleted. `cdk destroy` removes the distribution and other stack resources, but the retained bucket must be emptied and deleted separately when no longer needed. AWS usage incurs charges.
