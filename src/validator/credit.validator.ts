import type { CreditRequest } from '../dto/credit.dto';

export function validateCreditRequest(body: CreditRequest): string | undefined {
	if (typeof body.dni !== 'string' || !/^\d+$/.test(body.dni)) {
		return 'El DNI debe ser estrictamente numérico';
	}

	if (typeof body.monto !== 'number' || body.monto < 0) {
		return 'El monto no puede ser negativo';
	}
}
