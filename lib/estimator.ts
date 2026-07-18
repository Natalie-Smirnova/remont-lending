export const ESTIMATOR_OPEN_EVENT = "remontdom:open-estimator";

export function openEstimator() {
  window.dispatchEvent(new Event(ESTIMATOR_OPEN_EVENT));
}
