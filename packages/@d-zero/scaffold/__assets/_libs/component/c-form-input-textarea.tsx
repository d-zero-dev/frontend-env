interface Props {
	readonly id: string;
	readonly name: string;
	readonly rows?: number;
	readonly cols?: number;
	readonly isRequired?: boolean;
}

export default function CFormInputTextarea({
	id,
	name,
	rows,
	cols,
	isRequired = false,
}: Props) {
	return (
		<textarea
			className="c-form-input-textarea"
			name={name}
			rows={rows}
			cols={cols}
			required={isRequired}
			id={id}
		/>
	);
}
