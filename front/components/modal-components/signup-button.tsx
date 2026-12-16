type Props = {
  onClick: () => void;
  disabled?: boolean;
};

export function SignupButton({ onClick, disabled }: Props) {
  return (
    <div className="w-32 mx-auto">
      <button
        type="button"
        onClick={onClick}
        disabled={disabled}
        className="bg-green h-12 w-32 radius-2 disabled:opacity-60"
      >
        <span className="h4">Signup</span>
      </button>
    </div>
  );
}

export default SignupButton;
