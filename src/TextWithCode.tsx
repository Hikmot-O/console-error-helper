type TextWithCodeProps = {
  text: string;
};

// Shows the parts of the text between backticks as code.
function TextWithCode({ text }: TextWithCodeProps) {
  return (
    <span>
      {text
        .split("`")
        .map((part, index) =>
          index % 2 === 1 ? <code key={index}>{part}</code> : part,
        )}
    </span>
  );
}

export default TextWithCode;
