import { seoGuidesBatchA } from "./seoGuidesBatchA";
import { seoGuidesBatchB } from "./seoGuidesBatchB";
import { seoGuidesBatchC } from "./seoGuidesBatchC";
import { seoGuidesBatchD } from "./seoGuidesBatchD";

export const extraSeoGuidesMap = {
  ...seoGuidesBatchA,
  ...seoGuidesBatchB,
  ...seoGuidesBatchC,
  ...seoGuidesBatchD,
};

export const extraSeoGuidesList = Object.values(extraSeoGuidesMap);
