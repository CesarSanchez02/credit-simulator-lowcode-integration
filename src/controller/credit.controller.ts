import { processCreditApplication } from '../service/credit.service';
import type { CreditRequest } from '../dto/credit.dto';
import { createJsonResponse } from '../utils/response.util';
import { validateCreditRequest } from '../validator/credit.validator';

export async function processCreditRequest(request: Request): Promise<Response> {
	try {
		if (Math.random() < 0.01) {
			return createJsonResponse({ error: 'Error interno simulado del servidor (1%)' }, 500);
		}

		const body = (await request.json()) as CreditRequest;
		const validationError = validateCreditRequest(body);

		if (validationError) {
			return createJsonResponse({ error: validationError }, 400);
		}

		const result = await processCreditApplication(body);
		console.log(`Procesado ticketId: ${body.ticketId} - Estado: ${result.finalStatus} - Score: ${result.score}`);

		return createJsonResponse(result);
	} catch {
		return createJsonResponse({ error: 'JSON malformado o cuerpo de petición inválido' }, 400);
	}
}
