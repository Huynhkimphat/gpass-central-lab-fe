// Health check endpoint for AWS Route53
// https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/health-checks-creating-values.html
export async function GET() {
  return new Response("HEALTHY_OK", {
    status: 200,
    headers: { "Content-Type": "text/plain" },
  });
}
