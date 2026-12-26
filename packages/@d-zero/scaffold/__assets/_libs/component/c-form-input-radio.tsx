interface Option {
	readonly value: string;
	readonly label: string;
	readonly id: string;
}

interface Props {
	/**
	 * 未選択時にもキーを送信するための`hidden`の`id`。`hidden`と各 radio は同じ`name`を
	 * 共有するので、`hidden`には`id`だけを渡す
	 */
	readonly hiddenId: string;
	readonly name: string;
	readonly options: readonly Option[];
	readonly isRequired?: boolean;
}

export default function CFormInputRadio({
	hiddenId,
	name,
	options,
	isRequired = false,
}: Props) {
	return (
		<div className="c-form-input-radio">
			{/* 未選択時にもキーが送信されるようにするための hidden（CMS 仕様） */}
			<input
				className="c-form-input-radio__hidden"
				type="hidden"
				name={name}
				value=""
				id={hiddenId}
			/>
			{options.map((option) => (
				<div className="c-form-input-radio__item">
					<span>
						<input
							type="radio"
							name={name}
							required={isRequired}
							value={option.value}
							id={option.id}
						/>
						<label htmlFor={option.id}>{option.label}</label>
					</span>
				</div>
			))}
		</div>
	);
}
