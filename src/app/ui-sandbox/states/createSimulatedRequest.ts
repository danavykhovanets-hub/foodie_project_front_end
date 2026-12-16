const RESPONSE_DELAY_MS = 800;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export function createSimulatedRequest() {
  let isFirstRequest = true;

  return async (): Promise<string[]> => {
    const shouldFail = isFirstRequest;
    isFirstRequest = false;

    await wait(RESPONSE_DELAY_MS);
    if (shouldFail) throw new Error("Simulated API error");

    return [];
  };
}
