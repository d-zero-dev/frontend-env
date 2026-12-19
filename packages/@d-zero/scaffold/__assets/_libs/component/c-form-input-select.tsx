interface Option {
	readonly value: string;
	readonly label: string;
}

interface Props {
	readonly id: string;
	readonly name: string;
	/** 選択肢。プレースホルダーの`option`（`value`が空）は呼び出し側が先頭に入れる */
	readonly options: readonly Option[];
	readonly isRequired?: boolean;
}

export default function CFormInputSelect({
	id,
	name,
	options,
	isRequired = false,
}: Props) {
	return (
		<select className="c-form-input-select" name={name} required={isRequired} id={id}>
			{options.map((option) => (
				<option value={option.value}>{option.label}</option>
			))}
		</select>
	);
}
