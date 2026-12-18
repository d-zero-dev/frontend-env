interface Props {
	/** 選択された項目。CMS が置き換えるプレースホルダーを入れる */
	readonly value?: readonly string[];
}

export default function CFormInputConfirmMulti({
	value = ['__選択項目1__', '__選択項目2__'],
}: Props) {
	return (
		<div className="c-form-input-confirm-multi">
			<ul>
				{value.map((item) => (
					<li>{item}</li>
				))}
			</ul>
		</div>
	);
}
