import CFormField from '@/component/c-form-field.tsx';
import CFormFieldset from '@/component/c-form-fieldset.tsx';
import CFormInputConfirmMulti from '@/component/c-form-input-confirm-multi.tsx';
import CFormInputConfirmText from '@/component/c-form-input-confirm-text.tsx';
import CFormInputConfirmTextarea from '@/component/c-form-input-confirm-textarea.tsx';

export default function Page301FormConfirmV2() {
	return (
		<div className="p-form">
			<div className="p-form__main">
				<div className="c-content-form">
					<div className="c-content-form__description">
						<div className="c-form-description">
							<p>以下の内容を送信します。</p>
						</div>
					</div>
					<div className="c-content-form__form">
						<form
							className="c-form"
							id="MailMessageIndexForm"
							action="__PATH_TO__"
							encType="multipart/form-data"
							method="post"
							acceptCharset="utf-8"
							noValidate>
							<input type="hidden" name="_method" value="POST" />
							<input
								id="Token__TOKEN__"
								type="hidden"
								name="data[_Token][key]"
								value="__TOKEN__"
							/>
							<input id="MailMessageMode" type="hidden" name="data[MailMessage][mode]" />
							<div className="c-form__field-list">
								<CFormFieldset label="フィールドグループ名" isRequired>
									<CFormField
										beforeAttachment="前見出し"
										afterAttachment="後見出し"
										isConfirm>
										<CFormInputConfirmText value="__入力内容__" />
									</CFormField>
									<CFormField afterAttachment="後見出し" isConfirm>
										<CFormInputConfirmText value="__入力内容__" />
									</CFormField>
								</CFormFieldset>
								<CFormFieldset label="単体フィールド名" isRequired>
									<CFormField
										beforeAttachment="前見出し"
										afterAttachment="後見出し"
										isConfirm>
										<CFormInputConfirmText value="__入力内容__" />
									</CFormField>
								</CFormFieldset>
								<CFormFieldset label="氏名" isRequired>
									<CFormField beforeAttachment="姓" isConfirm>
										<CFormInputConfirmText value="__入力内容__" />
									</CFormField>
									<CFormField beforeAttachment="名" isConfirm>
										<CFormInputConfirmText value="__入力内容__" />
									</CFormField>
								</CFormFieldset>
								<CFormFieldset label="フリガナ">
									<CFormField beforeAttachment="セイ" isConfirm>
										<CFormInputConfirmText value="__入力内容__" />
									</CFormField>
									<CFormField beforeAttachment="メイ" isConfirm>
										<CFormInputConfirmText value="__入力内容__" />
									</CFormField>
								</CFormFieldset>
								<CFormFieldset label="住所">
									<CFormField beforeAttachment="〒" isConfirm>
										<CFormInputConfirmText value="__入力内容__" />
									</CFormField>
									<CFormField type="select" beforeAttachment="都道府県" isConfirm>
										<CFormInputConfirmText value="__入力内容__" />
									</CFormField>
									<CFormField beforeAttachment="市区町村" isConfirm>
										<CFormInputConfirmText value="__入力内容__" />
									</CFormField>
									<CFormField beforeAttachment="番地" isConfirm>
										<CFormInputConfirmText value="__入力内容__" />
									</CFormField>
								</CFormFieldset>
								<CFormFieldset label="チェックボックス単体" isRequired>
									<CFormField
										type="checkbox"
										beforeAttachment="チェックボックス前見出し"
										isConfirm>
										<CFormInputConfirmMulti value={['__選択項目1__', '__選択項目2__']} />
									</CFormField>
								</CFormFieldset>
								<CFormFieldset label="チェックボックス" isRequired>
									<CFormField type="checkbox" isConfirm>
										<CFormInputConfirmMulti value={['__選択項目1__', '__選択項目2__']} />
									</CFormField>
									<CFormField beforeAttachment="その他" isConfirm>
										<CFormInputConfirmText value="__入力内容__" />
									</CFormField>
								</CFormFieldset>
								<CFormFieldset label="電話番号">
									<CFormField isConfirm>
										<CFormInputConfirmText value="__入力内容__" />
									</CFormField>
								</CFormFieldset>
								<CFormFieldset label="メールアドレス" isRequired>
									<CFormField isConfirm>
										<CFormInputConfirmText value="__入力内容__" />
									</CFormField>
								</CFormFieldset>
								<CFormFieldset label="生まれ年" isRequired>
									<CFormField type="select" isConfirm>
										<CFormInputConfirmText value="__入力内容__" />
									</CFormField>
								</CFormFieldset>
								<CFormFieldset label="性別">
									<CFormField type="radio" isConfirm>
										<CFormInputConfirmText value="__選択項目__" />
									</CFormField>
								</CFormFieldset>
								<CFormFieldset label="テキストエリア" attention="注意書き">
									<CFormField type="textarea" isConfirm>
										<CFormInputConfirmTextarea value="__入力内容__" />
									</CFormField>
								</CFormFieldset>
								<CFormFieldset label="テキストエリア">
									<CFormField
										type="textarea"
										beforeAttachment="前見出し"
										afterAttachment="後見出し"
										isConfirm>
										<CFormInputConfirmTextarea value="__入力内容__" />
									</CFormField>
								</CFormFieldset>
								<CFormFieldset label="ファイル添付">
									<CFormField
										type="file"
										beforeAttachment="前見出し"
										afterAttachment="後見出し"
										isConfirm>
										<CFormInputConfirmText value="__ファイル名__" />
									</CFormField>
								</CFormFieldset>
							</div>
							<div className="c-form__submit">
								<button type="submit">
									<span>入力画面に戻る</span>
								</button>
								<button type="submit">
									<span>送信する</span>
								</button>
							</div>
						</form>
					</div>
				</div>
			</div>
		</div>
	);
}
