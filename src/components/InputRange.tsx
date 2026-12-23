import { ChangeEvent, useCallback } from "react";

interface Props {
  id: string;
  val: string;
  afterChange: (e: ChangeEvent<HTMLInputElement>) => void;
}

const InputRange = ({ id, val, afterChange }: Props) => {
  const onChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    afterChange(e);
  }, []);

  return (
    <input
      className="range"
      id={id}
      type="range"
      min="0"
      max="1"
      step="0.01"
      style={{ "--range-progress": val.toString() } as React.CSSProperties}
      value={val}
      onChange={onChange}
    />
  );
};

export default InputRange;
