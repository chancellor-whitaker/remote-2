import { useDeferredValue, useCallback, useState } from "react";

export const useDropdown = (params = {}) => {
  const [selected, setSelected] = useState();

  const { multiple, options } = params;

  const isSet = selected instanceof Set;

  const isSelectable = Array.isArray(options) && options.length > 0;

  const shouldInitialize = !isSet && isSelectable;

  const selectAll = () => setSelected(new Set(options));

  if (shouldInitialize) selectAll();

  const handleChange = useCallback(
    (clicked, isClickedActive) =>
      setSelected((selectedOptions) => {
        if (clicked === undefined) {
          return isClickedActive ? new Set() : new Set(options);
        }

        return isClickedActive
          ? new Set([...selectedOptions].filter((option) => option !== clicked))
          : new Set([clicked, ...selectedOptions]);
      }),
    [options],
  );
  const shouldTrim = !multiple && isSet && selected.size > 1;

  const onlyKeepFirstSelected = () => setSelected((selectedOptions) => new Set([[...selectedOptions][0]]));

  if (shouldTrim) onlyKeepFirstSelected();

  const deferredSelected = useDeferredValue(selected);

  return { ...params, selected: deferredSelected ? deferredSelected : new Set(), handleChange };
};
