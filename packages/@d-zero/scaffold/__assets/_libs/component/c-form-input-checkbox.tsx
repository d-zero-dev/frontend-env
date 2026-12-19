interface Option {
	readonly value: string;
	readonly label: string;
	readonly id: string;
}

interface Props {
	/** 未選択時にもキーを送信するための`hidden`の`id` */
	readonly hiddenId: string;
	/** 未選択時にもキーを送信するための`hidden`の`name`（各 checkbox の`name`から`[]`を除いたもの） */
	readonly hiddenName: string;
	readonly name: string;
	readonly options: readonly Option[];
}

export default function CFormInputCheckbox({
	hiddenId,
	hiddenName,
	name,
	options,
}: Props) {
	return (
		<div className="c-form-input-checkbox">
			{/* 未選択時にもキーが送信されるようにするための hidden（CMS 仕様） */}
			<input
				className="c-form-input-checkbox__hidden"
				type="hidden"
				name={hiddenName}
				value=""
				id={hiddenId}
			/>
			{/*
				checkbox には required を出力しない。各 input に付くと「全項目チェック必須」の挙動になるため。
				「1つ以上選択必須」の検証はサーバー側の責務
			*/}
			{options.map((option) => (
				<div className="c-form-input-checkbox__item">
					<input type="checkbox" name={name} value={option.value} id={option.id} />
					<label htmlFor={option.id}>{option.label}</label>
				</div>
			))}
		</div>
	);
}
