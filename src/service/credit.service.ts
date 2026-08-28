import type { CreditRequest, CreditResponse, CreditStatus } from '../dto/credit.dto';

export interface CreditProcessingOptions {
	random?: () => number;
	delay?: (milliseconds: number) => Promise<void>;
}

const wait = (milliseconds: number) => new Promise<void>((resolve) => setTimeout(resolve, milliseconds));

export async function processCreditApplication(request: CreditRequest, options: CreditProcessingOptions = {}): Promise<CreditResponse> {
	const random = options.random ?? Math.random;
	const delay = options.delay ?? wait;
	const delaySeconds = Math.floor(random() * 5) + 6;

	await delay(delaySeconds * 1000);

	console.log(`Tiempo de espera: ${delaySeconds} segundos`);
	const riskScore = calculateRiskScore(request.dni, request.monto, random);

	return {
		ticketId: request.ticketId || 'N/A',
		score: riskScore,
		finalStatus: determineCreditStatus(request.dni, riskScore),
	};
}

function calculateRiskScore(dni: string, monto: number, random: () => number): number {
	let finalScore = Math.floor(random() * 41) + 60;
	console.log(`Score inicial: ${finalScore}`);
	const sumDniDigits = dni.split('').reduce((sum, digit) => sum + Number.parseInt(digit, 10), 0);

	if (sumDniDigits % 2 === 0) {
		finalScore -= 20;
	}

	if (monto > 50000) {
		finalScore -= 30;
	}

	return Math.min(100, Math.max(0, finalScore));
}

function determineCreditStatus(dni: string, score: number): CreditStatus {
	if (dni.length > 8) {
		return 'Aprobado';
	}

	if (score >= 70) {
		return 'Aprobado';
	}

	if (score >= 50) {
		return 'Observado';
	}

	return 'Rechazado';
}
