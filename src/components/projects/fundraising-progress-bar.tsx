import {
  calculateFundraisingProgress,
  formatCurrency,
  cn,
} from "@/lib/utils";

interface FundraisingProgressBarProps {
  goal: number;
  verifiedAmountRaised: number | null;
  statusLabel?: string;
  className?: string;
}

export function FundraisingProgressBar({
  goal,
  verifiedAmountRaised,
  className,
}: FundraisingProgressBarProps) {
  const progress = calculateFundraisingProgress(goal, verifiedAmountRaised);

  return (
    <div className={cn("space-y-2", className)}>
      <div className="flex items-baseline justify-between gap-2 text-sm">
        <div>
          {progress.hasVerifiedAmount && progress.verifiedRaised > 0 ? (
            <>
              <span className="font-bold text-[#102A43]">
                {formatCurrency(progress.verifiedRaised)}
              </span>{" "}
              <span className="text-slate-600">raised</span>
            </>
          ) : (
            <span className="text-xs font-semibold text-[#16856A]">
              Active Fundraising Initiative
            </span>
          )}
        </div>
        <div className="text-right">
          <span className="text-xs text-slate-500">Target: </span>
          <span className="font-bold text-[#102A43]">
            {formatCurrency(progress.goal)}
          </span>
        </div>
      </div>

      <div
        role="progressbar"
        aria-label="Campaign fundraising progress"
        aria-valuenow={progress.displayPercentage}
        aria-valuemin={0}
        aria-valuemax={100}
        className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200"
      >
        <div
          className="h-full rounded-full bg-[#16856A] transition-all duration-500 motion-reduce:transition-none"
          style={{
            width: `${
              progress.hasVerifiedAmount && progress.displayPercentage > 0
                ? progress.displayPercentage
                : 100
            }%`,
            opacity:
              progress.hasVerifiedAmount && progress.displayPercentage > 0
                ? 1
                : 0.25,
          }}
        />
      </div>

      <div className="flex items-center justify-between text-xs text-slate-500">
        <span>
          {progress.hasVerifiedAmount && progress.verifiedRaised > 0
            ? `${progress.percentage}% of goal funded`
            : "85%+ direct program allocation"}
        </span>
        <span className="font-medium text-[#102A43]">Milestone-Based</span>
      </div>
    </div>
  );
}
