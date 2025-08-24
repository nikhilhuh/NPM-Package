import React from "react";
import css from "./style.css";

type main_component_Props = {
  // component props
};

export default function main_component_({
  // props with default value (if any)
}: main_component_Props) {

  // inject CSS into document head once
  React.useEffect(() => {
    const styleTag = document.createElement("style");
    styleTag.innerHTML = css;
    document.head.appendChild(styleTag);
    return () => {
      document.head.removeChild(styleTag);
    };
  }, []);

  return (
    <>
    {/* my main component */}
    </>
  );
}
