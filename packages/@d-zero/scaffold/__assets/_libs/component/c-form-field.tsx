import type { ReactNode } from 'react';

interface Props {
	/** 入力の種類。`data-type`属性に出し、CSS が並べ方の切り替えに使う */
	readonly type?: string;
	/** フィールド（`.c-form-field`）の`id`。省略すると`id`属性を出さない */
	readonly id?: string;
	/**
	 * 紐付ける入力の`id`。渡すと前後見出しのどちらかが`label`になる。
	 * 単体フィールドのように親の`CFormFieldset`が`label`を持つとき、checkbox/radio の
	 * ように各選択肢が`label`を持つときは渡さない（前後見出しはどちらも`span`になる）
	 */
	readonly htmlFor?: string;
	/** 前見出し */
	readonly beforeAttachment?: string;
	/** 後見出し */
	readonly afterAttachment?: string;
	/** 説明文 */
	readonly description?: string;
	/** エラーメッセージ */
	readonly errorMessage?: string;
	/** 確認ページ用。`true`で説明文とエラーメッセージの欄を出さない */
	readonly isConfirm?: boolean;
	/** 入力（`CFormInput*`）を入れる */
	readonly children?: ReactNode;
}

export default function CFormField({
	type = 'text',
	id,
	htmlFor,
	beforeAttachment = '',
	afterAttachment = '',
	description = '',
	errorMessage = '',
	isConfirm = false,
	children,
}: Props) {
	// CMS要件: htmlFor を渡したときは 前見出し を label とする。前見出しが空であれば 後見出し を label とする
	const isBeforeAttachmentLabel = Boolean(htmlFor && beforeAttachment);
	const isAfterAttachmentLabel = Boolean(htmlFor && !beforeAttachment && afterAttachment);

	return (
		<div className="c-form-field" data-type={type} id={id}>
			<div className="c-form-field__grid">
				<div className="c-form-field__main">
					<div className="c-form-field__attachment-before">
						{isBeforeAttachmentLabel ? (
							<label htmlFor={htmlFor}>{beforeAttachment}</label>
						) : (
							beforeAttachment && <span>{beforeAttachment}</span>
						)}
					</div>
					<div className="c-form-field__input">{children}</div>
					<div className="c-form-field__attachment-after">
						{isAfterAttachmentLabel ? (
							<label htmlFor={htmlFor}>{afterAttachment}</label>
						) : (
							afterAttachment && <span>{afterAttachment}</span>
						)}
					</div>
				</div>
				{!isConfirm && (
					<>
						<div className="c-form-field__description">
							<span>{description}</span>
						</div>
						<div className="c-form-field__error-message">
							<span>{errorMessage}</span>
						</div>
					</>
				)}
			</div>
		</div>
	);
}
