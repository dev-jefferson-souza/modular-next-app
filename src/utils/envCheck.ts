/**
 * Recebe a chave da feature e verifica se a feature está habilitada por conta
 * do período de testes ou se a build possui a feature.
 *
 * @param featureKey
 * @returns
 */
export function isFeatureEnabled(featureKey: keyof NodeJS.ProcessEnv) {
  /*
   * Valida se está em período de testes, caso esteja, todas as features
   * estarão ativadas e por tanto o retorno é true.
   */
  if (process.env.TRIAL_PERIOD_END) {
    const trialEnd = new Date(process.env.TRIAL_PERIOD_END);
    const now = new Date();

    return trialEnd > now;
  }

  /*
   * Caso o período de testes já tenha expirado, verificamos se a build possui
   * a feature fornecida ativada.
   */
  if (process.env[featureKey] !== "true") {
    return { notFound: true };
  }

  return { props: {} };
}
