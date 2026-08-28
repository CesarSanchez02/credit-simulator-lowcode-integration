import { corsHeaders } from '../config/http.config';

export function createJsonResponse(body: unknown, status = 200): Response {
	return new Response(JSON.stringify(body), {
		status,
		headers: corsHeaders,
	});
}
