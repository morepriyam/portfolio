type SegmentedOption<T extends string> = { value: T; label: string };

type SegmentedState<T extends string> =
  | { defaultValue: T; value?: never; onValueChange?: never }
  | { value: T | undefined; onValueChange: (value: T) => void; defaultValue?: never };

type SegmentedProps<T extends string> = {
  name: string;
  legend: string;
  showLegend?: boolean;
  className?: string;
  stack?: boolean;
  options: readonly SegmentedOption<T>[];
} & SegmentedState<T>;

export function Segmented<T extends string>({
  name,
  legend,
  showLegend = false,
  className,
  stack = false,
  options,
  ...state
}: SegmentedProps<T>) {
  return (
    <fieldset className={className ? `segmented-field ${className}` : "segmented-field"}>
      <legend className={showLegend ? "field-label" : "sr-only"}>{legend}</legend>
      <div
        className="segmented"
        style={{ "--count": options.length }}
        data-stack={stack ? "" : undefined}
      >
        <span className="segmented-thumb" aria-hidden="true" />
        {options.map((option) => (
          <label key={option.value}>
            <input
              type="radio"
              name={name}
              value={option.value}
              {...(state.onValueChange
                ? {
                    checked: state.value === option.value,
                    onChange: () => state.onValueChange(option.value),
                  }
                : { defaultChecked: state.defaultValue === option.value })}
            />
            <span>{option.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
