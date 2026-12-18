interface Props {
	readonly id: string;
	readonly name: string;
	readonly maxLength?: number;
	readonly size?: number;
	readonly isRequired?: boolean;
}

export default function CFormInputText({
	id,
	name,
	maxLength,
	size,
	isRequired = false,
}: Props) {
	return (
		<input
			className="c-form-input-text"
			type="text"
			name={name}
			maxLength={maxLength}
			size={size}
			required={isRequired}
			id={id}
		/>
	);
}
