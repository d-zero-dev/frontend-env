interface Props {
	readonly id: string;
	readonly name: string;
	readonly isRequired?: boolean;
}

export default function CFormInputFile({ id, name, isRequired = false }: Props) {
	return (
		<input
			className="c-form-input-file"
			name={name}
			type="file"
			required={isRequired}
			id={id}
		/>
	);
}
