import type { NextRequest } from 'next/server';
import type { IEngine } from '../../../../src/types/lib';

// Import the Engine singleton from the lib
const engine: IEngine = require('../../../../src/lib/Engine');

/**
 * GET handler for retrieving engine status
 * @returns JSON response with current engine status
 */
export async function GET(_request: NextRequest): Promise<Response> {
  return Response.json(engine.getStatus());
}
