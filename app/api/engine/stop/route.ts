import type { NextRequest } from 'next/server';
import type { IEngine } from '../../../../src/types/lib';

// Import the Engine singleton from the lib
const engine: IEngine = require('../../../../src/lib/Engine');

/**
 * POST handler for stopping the engine
 * @returns JSON response with engine stop result
 */
export async function POST(_request: NextRequest): Promise<Response> {
  const result = engine.stop();
  return Response.json(result);
}
