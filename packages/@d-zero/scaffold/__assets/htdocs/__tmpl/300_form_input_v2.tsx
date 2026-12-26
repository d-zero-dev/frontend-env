import { html, type PageProps } from 'kamado/jsx';

import CFormField from '@/component/c-form-field.tsx';
import CFormFieldset from '@/component/c-form-fieldset.tsx';
import CFormInputCheckbox from '@/component/c-form-input-checkbox.tsx';
import CFormInputFile from '@/component/c-form-input-file.tsx';
import CFormInputRadio from '@/component/c-form-input-radio.tsx';
import CFormInputSelect from '@/component/c-form-input-select.tsx';
import CFormInputText from '@/component/c-form-input-text.tsx';
import CFormInputTextarea from '@/component/c-form-input-textarea.tsx';

export default function Page300FormInputV2({ data }: Pick<PageProps, 'data'>) {
	return (
		<div className="p-form">
			<div className="p-form__main">
				<div className="c-content-form">
					{html('<!-- CMS要件: メールフォーム概要-->')}
					<div className="c-content-form__description">
						<div className="c-form-description">
							<p>
								こちらのフォームよりご応募ください。記入いただいた内容を検討の上、弊社人事担当者よりメールにてご返信いたします。
							</p>
						</div>
					</div>
					{html('<!-- CMS要件: メールフォーム概要ここまで-->')}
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
								<CFormFieldset
									label="フィールドグループ名"
									id="GroupMailMessageField1"
									isGrouped
									isRequired
									attention="注意書き">
									<CFormField
										type="text"
										id="FieldMailMessageField1"
										htmlFor="MailMessageField1"
										beforeAttachment="前見出し"
										afterAttachment="後見出し"
										description="説明文"
										errorMessage="エラーメッセージ">
										<CFormInputText
											id="MailMessageField1"
											name="data[MailMessage][field1]"
											maxLength={255}
											isRequired
										/>
									</CFormField>
									<CFormField
										type="text"
										id="FieldMailMessageField2"
										htmlFor="MailMessageField2"
										afterAttachment="後見出し"
										description="説明文"
										errorMessage="エラーメッセージ">
										<CFormInputText
											id="MailMessageField2"
											name="data[MailMessage][field2]"
											maxLength={255}
											isRequired
										/>
									</CFormField>
								</CFormFieldset>
								<CFormFieldset
									label="単体フィールド名"
									id="GroupMailMessageField3"
									htmlFor="MailMessageField3"
									isRequired
									attention="注意書き">
									<CFormField
										type="text"
										id="FieldMailMessageField3"
										beforeAttachment="前見出し"
										afterAttachment="後見出し"
										description="説明文"
										errorMessage="エラーメッセージ">
										<CFormInputText
											id="MailMessageField3"
											name="data[MailMessage][field3]"
											maxLength={255}
											isRequired
										/>
									</CFormField>
								</CFormFieldset>
								<CFormFieldset
									label="氏名"
									id="GroupMailMessageName"
									isGrouped
									isRequired>
									<CFormField
										type="text"
										id="FieldMailMessageLastName"
										htmlFor="MailMessageLastName"
										beforeAttachment="姓">
										<CFormInputText
											id="MailMessageLastName"
											name="data[MailMessage][LastName]"
											isRequired
										/>
									</CFormField>
									<CFormField
										type="text"
										id="FieldMailMessageFirstName"
										htmlFor="MailMessageFirstName"
										beforeAttachment="名">
										<CFormInputText
											id="MailMessageFirstName"
											name="data[MailMessage][FirstName]"
											isRequired
										/>
									</CFormField>
								</CFormFieldset>
								<CFormFieldset
									label="フリガナ"
									id="GroupMessageNameKana1"
									isGrouped
									attention="カタカナで入力してください">
									<CFormField
										type="text"
										id="FieldMailMessageLastNameKana"
										htmlFor="MailMessageLastNameKana"
										beforeAttachment="セイ">
										<CFormInputText
											id="MailMessageLastNameKana"
											name="data[MailMessage][LastNameKana]"
											isRequired
										/>
									</CFormField>
									<CFormField
										type="text"
										id="FieldMailMessageFirstNameKana"
										htmlFor="MailMessageFirstNameKana"
										beforeAttachment="メイ">
										<CFormInputText
											id="MailMessageFirstNameKana"
											name="data[MailMessage][FirstNameKana]"
											isRequired
										/>
									</CFormField>
								</CFormFieldset>
								<CFormFieldset label="住所" id="GroupMessageZip" isGrouped>
									<CFormField
										type="text"
										id="FieldMessageZip"
										htmlFor="MailMessageZip"
										beforeAttachment="〒"
										description="ハイフンを除く半角数字で入力してください">
										<CFormInputText
											id="MailMessageZip"
											name="data[MailMessage][zip]"
											maxLength={8}
											size={10}
										/>
									</CFormField>
									<CFormField
										type="select"
										id="FieldMessageAddress1"
										htmlFor="MailMessageAddress1"
										beforeAttachment="都道府県">
										<CFormInputSelect
											id="MailMessageAddress1"
											name="data[MailMessage][address_1]"
											options={[
												{ value: '', label: '選択してください' },
												...data.data.prefectureOptions,
											]}
										/>
									</CFormField>
									<CFormField
										type="text"
										id="FieldMessageAddress2"
										htmlFor="MailMessageAddress2"
										beforeAttachment="市区町村">
										<CFormInputText
											id="MailMessageAddress2"
											name="data[MailMessage][address_2]"
											maxLength={200}
											size={30}
										/>
									</CFormField>
									<CFormField
										type="text"
										id="FieldMessageAddress3"
										htmlFor="MailMessageAddress3"
										beforeAttachment="番地">
										<CFormInputText
											id="MailMessageAddress3"
											name="data[MailMessage][address_3]"
											maxLength={200}
											size={30}
										/>
									</CFormField>
								</CFormFieldset>
								{html(
									'<!-- CMS要件: グループ化していない場合でも チェックボックスでは fieldset/legend の構造-->',
								)}
								<CFormFieldset
									label="チェックボックス単体"
									id="GroupMessageCategory"
									isGrouped
									isRequired>
									<CFormField
										type="checkbox"
										id="FieldMessageCategory"
										beforeAttachment="チェックボックス前見出し"
										afterAttachment="チェックボックス後見出し">
										<CFormInputCheckbox
											hiddenId="MailMessageCategory"
											hiddenName="data[MailMessage][category]"
											name="data[MailMessage][category][]"
											options={[
												{
													value: 'Item1',
													label: '項目1',
													id: 'MailMessageCategoryItem1',
												},
												{
													value: 'Item2',
													label: '項目2',
													id: 'MailMessageCategoryItem2',
												},
												{
													value: 'Item3',
													label: '項目3',
													id: 'MailMessageCategoryItem3',
												},
											]}
										/>
									</CFormField>
								</CFormFieldset>
								<CFormFieldset
									label="チェックボックス"
									id="GroupMessageContents"
									isGrouped
									isRequired
									attention="注意書き">
									<CFormField
										type="checkbox"
										id="FieldMessageContents"
										beforeAttachment="前見出し">
										<CFormInputCheckbox
											hiddenId="MailMessageField4"
											hiddenName="data[MailMessage][contents]"
											name="data[MailMessage][contents][]"
											options={[
												{ value: '1', label: '生麦生米生卵', id: 'MailMessageField41' },
												{
													value: '2',
													label: '赤パジャマ黄パジャマ茶パジャマ',
													id: 'MailMessageField42',
												},
												{
													value: '3',
													label: '青巻紙赤巻紙黄巻紙',
													id: 'MailMessageField43',
												},
												{
													value: '4',
													label: '隣の客はよく柿食う客だ',
													id: 'MailMessageField44',
												},
												{
													value: '5',
													label:
														'かえるぴょこぴょこ3ぴょこぴょこ あわせてぴょこぴょこ6ぴょこぴょこ',
													id: 'MailMessageField45',
												},
												{
													value: '6',
													label: '東京特許許可局許可局長',
													id: 'MailMessageField46',
												},
												{ value: '7', label: 'その他', id: 'MailMessageField47' },
											]}
										/>
									</CFormField>
									<CFormField
										type="text"
										id="FieldMessageContentsOther"
										htmlFor="MailMessageContentsOther"
										beforeAttachment="その他"
										afterAttachment="後見出し"
										description="その他を選択された場合は内容をご入力ください。">
										<CFormInputText
											id="MailMessageContentsOther"
											name="data[MailMessage][contents_other]"
											maxLength={255}
											size={30}
										/>
									</CFormField>
								</CFormFieldset>
								<CFormFieldset
									label="電話番号"
									id="GroupMessageTel"
									htmlFor="MailMessageTel"
									attention="注意書き">
									<CFormField
										type="text"
										id="FieldMessageTel"
										beforeAttachment="前見出し"
										afterAttachment="後見出し">
										<CFormInputText
											id="MailMessageTel"
											name="data[MailMessage][tel]"
											maxLength={13}
											size={15}
										/>
									</CFormField>
								</CFormFieldset>
								<CFormFieldset
									label="メールアドレス"
									id="GroupMessageEmail1"
									htmlFor="MailMessageEmail1"
									isRequired
									attention="注意書き">
									<CFormField
										type="text"
										id="FieldMessageEmail1"
										beforeAttachment="前見出し"
										afterAttachment="後見出し">
										<CFormInputText
											id="MailMessageEmail1"
											name="data[MailMessage][email_1]"
											maxLength={255}
										/>
									</CFormField>
								</CFormFieldset>
								<CFormFieldset
									label="生まれ年"
									id="GroupMessageBirth"
									htmlFor="MailMessageBirth"
									isRequired
									attention="注意書き">
									<CFormField
										type="select"
										id="FieldMessageBirth"
										beforeAttachment="前見出し"
										afterAttachment="後見出し">
										<CFormInputSelect
											id="MailMessageBirth"
											name="data[MailMessage][birth]"
											options={[
												{ value: '', label: '選択してください' },
												...data.data.birthYearOptions,
											]}
										/>
									</CFormField>
								</CFormFieldset>
								<CFormFieldset
									label="性別"
									id="GroupMessageSex"
									isGrouped
									attention="注意書き">
									<CFormField
										type="radio"
										id="FieldMessageSex"
										beforeAttachment="前見出し"
										afterAttachment="後見出し">
										<CFormInputRadio
											hiddenId="MailMessageSex_"
											name="data[MailMessage][sex]"
											options={[
												{ value: '1', label: '男性', id: 'MailMessageSex1' },
												{ value: '2', label: '女性', id: 'MailMessageSex2' },
											]}
										/>
									</CFormField>
								</CFormFieldset>
								<CFormFieldset
									label="テキストエリア"
									id="GroupMessageMessage"
									htmlFor="MailMessageMessage"
									attention="注意書き">
									<CFormField
										type="textarea"
										id="FieldMessageMessage"
										beforeAttachment="前見出し"
										afterAttachment="後見出し">
										<CFormInputTextarea
											id="MailMessageMessage"
											name="data[MailMessage][message]"
											rows={10}
										/>
									</CFormField>
								</CFormFieldset>
								<CFormFieldset
									label="テキストエリア"
									id="GroupMessageMessage2"
									htmlFor="MailMessageMessage2"
									attention="注意書き">
									<CFormField
										type="textarea"
										id="FieldMessageMessage2"
										beforeAttachment="前見出し"
										afterAttachment="後見出し">
										<CFormInputTextarea
											id="MailMessageMessage2"
											name="data[MailMessage][message2]"
											rows={10}
											cols={20}
										/>
									</CFormField>
								</CFormFieldset>
								<CFormFieldset
									label="ファイル添付"
									id="GroupMessageFile"
									htmlFor="MailMessageFile"
									attention="注意書き">
									<CFormField
										type="file"
										id="FieldMessageFile"
										beforeAttachment="前見出し"
										afterAttachment="後見出し">
										<CFormInputFile id="MailMessageFile" name="data[MailMessage][File]" />
									</CFormField>
								</CFormFieldset>
							</div>
							<div className="c-form__agreement">
								<p>
									送信前に
									<a href="__PATH_TO__">個人情報保護方針</a>
									をご確認ください。
								</p>
							</div>
							<div className="c-form__submit">
								<button id="BtnMessageConfirm" type="submit">
									<span>送信内容を確認</span>
								</button>
							</div>
							<input
								id="TokenFields__TOKEN"
								type="hidden"
								name="data[_Token][fields]"
								value="__TOKEN__"
							/>
							<input
								id="TokenUnlocked__TOKEN"
								type="hidden"
								name="data[_Token][unlocked]"
								value="__TOKEN__"
							/>
						</form>
					</div>
				</div>
			</div>
		</div>
	);
}
