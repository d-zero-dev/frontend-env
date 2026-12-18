import type { ReactNode } from 'react';

interface Props {
	/** 見出しのテキスト */
	readonly label: string;
	/** グループ（`.c-form-fieldset`）の`id`。省略すると`id`属性を出さない */
	readonly id?: string;
	/**
	 * 見出しを`label`にして紐付ける入力の`id`。`isGrouped`が`false`のときだけ使う。
	 * 省略すると見出しは`span`になる
	 */
	readonly htmlFor?: string;
	/**
	 * `fieldset`/`legend`の構造にするか。複数のフィールドをまとめるとき、および
	 * checkbox/radio のように単一のフィールドでも CMS 要件で`fieldset`/`legend`に
	 * するときに`true`。`false`のときは`div`と見出しの構造
	 */
	readonly isGrouped?: boolean;
	/** `true`で「必須」、`false`で「任意」のバッジを出す */
	readonly isRequired?: boolean;
	/** 注意書き */
	readonly attention?: string;
	/** フィールド（`CFormField`）を並べる */
	readonly children?: ReactNode;
}

export default function CFormFieldset({
	label,
	id,
	htmlFor,
	isGrouped = false,
	isRequired = false,
	attention = '',
	children,
}: Props) {
	const badgeKind = isRequired ? 'required' : 'optional';
	const badgeLabel = isRequired ? '必須' : '任意';
	const badge = (
		<span className="c-form-fieldset__heading-badge" data-kind={badgeKind}>
			{badgeLabel}
		</span>
	);
	const attentionSlot = (
		<div className="c-form-fieldset__attention">
			<span>{attention}</span>
		</div>
	);
	const fieldSlot = <div className="c-form-fieldset__field">{children}</div>;

	return (
		<div className="c-form-fieldset" id={id}>
			{isGrouped ? (
				<fieldset className="c-form-fieldset__grid">
					<legend className="c-form-fieldset__heading">
						<span className="c-form-fieldset__heading-main">{label}</span>
						{badge}
					</legend>
					{attentionSlot}
					{fieldSlot}
				</fieldset>
			) : (
				<div className="c-form-fieldset__grid">
					<div className="c-form-fieldset__heading">
						{htmlFor ? (
							<label className="c-form-fieldset__heading-main" htmlFor={htmlFor}>
								{label}
							</label>
						) : (
							<span className="c-form-fieldset__heading-main">{label}</span>
						)}
						{badge}
					</div>
					{attentionSlot}
					{fieldSlot}
				</div>
			)}
		</div>
	);
}
