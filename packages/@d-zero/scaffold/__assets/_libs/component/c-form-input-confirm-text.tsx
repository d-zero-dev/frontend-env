interface Props {
	/** 入力された値。CMS が置き換えるプレースホルダーを入れる */
	readonly value?: string;
}

export default function CFormInputConfirmText({ value = '__入力内容__' }: Props) {
	return (
		<div className="c-form-input-confirm-text">
			<span>{value}</span>
		</div>
	);
}
