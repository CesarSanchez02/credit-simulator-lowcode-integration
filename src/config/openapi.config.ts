export const openApiDocument = {
	openapi: '3.0.3',
	info: {
		title: 'Credit Score API',
		version: '1.0.0',
		description: 'API para procesar solicitudes de evaluación crediticia.',
	},
	paths: {
		'/api/credit/process': {
			post: {
				summary: 'Procesa una solicitud de crédito',
				requestBody: {
					required: true,
					content: {
						'application/json': {
							schema: { $ref: '#/components/schemas/CreditRequest' },
						},
					},
				},
				responses: {
					'200': {
						description: 'Solicitud procesada.',
						content: {
							'application/json': {
								schema: { $ref: '#/components/schemas/CreditResponse' },
							},
						},
					},
					'400': { description: 'Solicitud inválida.' },
					'500': { description: 'Error interno simulado.' },
				},
			},
		},
	},
	components: {
		schemas: {
			CreditRequest: {
				type: 'object',
				required: ['dni', 'monto'],
				properties: {
					ticketId: { type: 'string' },
					dni: { type: 'string', pattern: '^\\d+$' },
					monto: { type: 'number', minimum: 0 },
					callbackUrl: { type: 'string', format: 'uri' },
				},
			},
			CreditResponse: {
				type: 'object',
				properties: {
					ticketId: { type: 'string' },
					score: { type: 'number', minimum: 0, maximum: 100 },
					finalStatus: { type: 'string', enum: ['Aprobado', 'Rechazado', 'Observado'] },
				},
			},
		},
	},
} as const;
