import type { Project } from "@/data/projects";
import { ClusterCover } from "./cluster";
import {
  EducationCover,
  GamingCover,
  HrCover,
  MarketplaceCover,
  PaymentCover,
} from "./editorial";
import { GatewayCover } from "./gateway";
import { IncidentCover } from "./incident";
import { PipelineCover } from "./pipeline";
import { PostureCover } from "./posture";
import { VoiceCover } from "./voice";

const covers = {
  pipeline: PipelineCover,
  posture: PostureCover,
  cluster: ClusterCover,
  incident: IncidentCover,
  gateway: GatewayCover,
  voice: VoiceCover,
  payment: PaymentCover,
  education: EducationCover,
  hr: HrCover,
  marketplace: MarketplaceCover,
  gaming: GamingCover,
} as const;

export function ProjectCover({ cover, title }: { cover: Project["cover"]; title: string }) {
  const Cover = covers[cover];
  return (
    <div className="h-full w-full" role="img" aria-label={`${title} cover diagram`}>
      <Cover />
    </div>
  );
}
