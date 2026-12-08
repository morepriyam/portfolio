type SegmentedOption = { value: string; label: string };

type SegmentedProps = {
  name: string;
  legend: string;
  options: readonly SegmentedOption[];
  defaultValue: string;
};

export function Segmented({ name, legend, options, defaultValue }: SegmentedProps) {
  return (
    <fieldset className="segmented" data-count={options.length}>
      <legend className="sr-only">{legend}</legend>
      <span className="segmented-thumb" aria-hidden="true" />
      {options.map((option) => (
        <label key={option.value}>
          <input
            type="radio"
            name={name}
            value={option.value}
            defaultChecked={option.value === defaultValue}
          />
          <span>{option.label}</span>
        </label>
      ))}
    </fieldset>
  );
}
