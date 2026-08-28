export interface CreditRequest {
	ticketId?: string;
	dni: string;
	monto: number;
	callbackUrl?: string;
}

export interface CreditResponse {
	ticketId: string;
	score: number;
	finalStatus: 'Aprobado' | 'Rechazado' | 'Observado';
}

export type CreditStatus = CreditResponse['finalStatus'];
