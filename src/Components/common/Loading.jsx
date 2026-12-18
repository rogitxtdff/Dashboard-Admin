const slices = [
  {
    clipPath: "polygon(0% 0%, 11.11% 0%, 11.11% 100%, 0% 100%)",
    fontSize: "calc(var(--main-size) / 20)",
    marginLeft: "-2.1em",
    opacity: 0.6,
    gradient: "4% 7%",
  },
  {
    clipPath: "polygon(11.11% 0%, 22.22% 0%, 22.22% 100%, 11.11% 100%)",
    fontSize: "calc(var(--main-size) / 16)",
    marginLeft: "-0.98em",
    opacity: 0.7,
    gradient: "9% 13%",
  },
  {
    clipPath: "polygon(22.22% 0%, 33.33% 0%, 33.33% 100%, 22.22% 100%)",
    fontSize: "calc(var(--main-size) / 13)",
    marginLeft: "-0.33em",
    opacity: 0.8,
    gradient: "15% 18%",
  },
  {
    clipPath: "polygon(33.33% 0%, 44.44% 0%, 44.44% 100%, 33.33% 100%)",
    fontSize: "calc(var(--main-size) / 11)",
    marginLeft: "-0.05em",
    opacity: 0.9,
    gradient: "20% 23%",
  },
  {
    clipPath: "polygon(44.44% 0%, 55.55% 0%, 55.55% 100%, 44.44% 100%)",
    fontSize: "calc(var(--main-size) / 10)",
    marginLeft: "0em",
    opacity: 1,
  },
  {
    clipPath: "polygon(55.55% 0%, 66.66% 0%, 66.66% 100%, 55.55% 100%)",
    fontSize: "calc(var(--main-size) / 11)",
    marginLeft: "0.05em",
    opacity: 0.9,
    gradient: "29% 32%",
    reverse: true,
  },
  {
    clipPath: "polygon(66.66% 0%, 77.77% 0%, 77.77% 100%, 66.66% 100%)",
    fontSize: "calc(var(--main-size) / 13)",
    marginLeft: "0.33em",
    opacity: 0.8,
    gradient: "34% 37%",
    reverse: true,
  },
  {
    clipPath: "polygon(77.77% 0%, 88.88% 0%, 88.88% 100%, 77.77% 100%)",
    fontSize: "calc(var(--main-size) / 16)",
    marginLeft: "0.98em",
    opacity: 0.7,
    gradient: "39% 42%",
    reverse: true,
  },
  {
    clipPath: "polygon(88.88% 0%, 100% 0%, 100% 100%, 88.88% 100%)",
    fontSize: "calc(var(--main-size) / 20)",
    marginLeft: "2.1em",
    opacity: 0.6,
    gradient: "45% 48%",
    reverse: true,
  },
];

const loaderStyle = {
  "--main-size": "4em",
  "--text-color": "#ffffff",
  "--shine-color": "#ffffff40",
  "--shadow-color": "#aaaaaa",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  overflow: "hidden",
  userSelect: "none",
  position: "relative",
  fontSize: "var(--main-size)",
  fontWeight: 900,
  textTransform: "uppercase",
  color: "var(--text-color)",
  width: "7.3em",
  height: "1em",
  filter: "drop-shadow(0 0 0.05em var(--shine-color))",
};

const textStyle = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  textAlign: "center",
  whiteSpace: "nowrap",
  overflow: "hidden",
  position: "absolute",
};

const Loading = () => (
  <>
    <style>{`
      @keyframes loading-wobble {
        0%, 100% { transform: translateX(-90%); }
        50% { transform: translateX(90%); }
      }
      @keyframes loading-scrolling {
        0% { transform: translateX(-100%); }
        100% { transform: translateX(100%); }
      }
      @keyframes loading-shadow {
        0% { background-position: -98% 0; }
        100% { background-position: 102% 0; }
      }
      .loading-line::before,
      .loading-line::after {
        content: "";
        position: absolute;
        height: 100%;
        width: 100%;
      }
      .loading-line::before {
        background-color: var(--text-color);
        opacity: 0.3;
      }
      .loading-line::after {
        background-color: var(--text-color);
        border-radius: 0.05em;
        transform: translateX(-90%);
        animation: loading-wobble 2s cubic-bezier(0.5, 0.8, 0.5, 0.2) infinite;
      }
    `}</style>

    <div className="absolute w-full h-screen z-40 top-0  right-0 flex justify-center items-center bg-[#0d0d10]">
      <div style={loaderStyle}>
        {slices.map((slice, index) => {
          const from = slice.reverse
            ? "var(--shadow-color)"
            : "var(--text-color)";
          const to = slice.reverse
            ? "var(--text-color)"
            : "var(--shadow-color)";

          return (
            <div
              key={index}
              style={{
                ...textStyle,
                ...slice,
                gradient: undefined,
                reverse: undefined,
              }}
            >
              <span
                style={{
                  animation:
                    "loading-scrolling 2s cubic-bezier(0.1, 0.6, 0.9, 0.4) infinite, loading-shadow 2s cubic-bezier(0.1, 0.6, 0.9, 0.4) infinite",
                  ...(slice.gradient
                    ? {
                        background: `linear-gradient(to right, ${from} ${slice.gradient.split(" ")[0]}, ${to} ${slice.gradient.split(" ")[1]})`,
                        backgroundSize: "200% auto",
                        backgroundClip: "text",
                        color: "transparent",
                      }
                    : {}),
                }}
              >
                Loading
              </span>
            </div>
          );
        })}

        <div
          className="loading-line"
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
            height: "0.05em",
            width: "calc(var(--main-size) / 2)",
            marginTop: "0.9em",
            borderRadius: "0.05em",
          }}
        />
      </div>
    </div>
  </>
);

export default Loading;
