import { ImpactMetric } from "@/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, ShieldCheck } from "lucide-react";

interface ImpactStatisticsProps {
  metrics: ImpactMetric[];
}

export function ImpactStatistics({ metrics }: ImpactStatisticsProps) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {metrics.map((metric) => {
        const isVerified = metric.verificationStatus === "verified";

        return (
          <Card
            key={metric.id}
            className="flex flex-col justify-between border-slate-200/90 bg-white hover:border-[#16856A]/40"
          >
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between gap-2">
                <Badge
                  variant={isVerified ? "emerald" : "outline"}
                  className="text-[11px]"
                >
                  {isVerified ? (
                    <span className="inline-flex items-center gap-1">
                      <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                      Program Scope
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1">
                      <ShieldCheck className="h-3 w-3 text-[#16856A]" aria-hidden="true" />
                      Stewardship Standard
                    </span>
                  )}
                </Badge>
                <span className="text-xs font-medium text-slate-500">
                  {metric.reportingPeriod}
                </span>
              </div>
              <CardTitle className="mt-3 text-lg text-[#102A43]">
                {metric.metricName}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="font-serif text-2xl font-bold text-[#16856A] sm:text-3xl">
                {metric.value !== null ? String(metric.value) : "Active"}
              </div>
              <p className="text-sm leading-relaxed text-[#243746]">
                {metric.description}
              </p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
