import { processCreditRequest } from '../controller/credit.controller';
import { corsHeaders } from '../config/http.config';
import { openApiDocument } from '../config/openapi.config';
import { createJsonResponse } from '../utils/response.util';

export function handleRoutes(request: Request): Promise<Response> | Response {
	const url = new URL(request.url);

	if (request.method === 'OPTIONS') {
		return new Response(null, { headers: corsHeaders });
	}

	if (url.pathname === '/openapi.json' && request.method === 'GET') {
		return createJsonResponse(openApiDocument);
	}

	if (url.pathname === '/api/credit/process' && request.method === 'POST') {
		return processCreditRequest(request);
	}

	return createJsonResponse({ message: 'Endpoint no encontrado. Usa POST /api/credit/process' }, 404);
}