import { html } from 'kamado/jsx';

// baserCMS に組み込むときに削除する`script`。
// 削除の目印の`⚠️`属性は JSX の属性名として書けないので、HTML の文字列で出力する。
//
// BurgerEditor の runtime（script.js にバンドル）は DOMContentLoaded 時点で window.google.maps を参照するため、
// Google Maps API は async/defer を付けずに script.js より前で読み込むこと
export default function MetaBasercms() {
	return html(
		'<script src="https://maps.google.com/maps/api/js?key=AIzaSyDc3Vko3MvdrlJuQyEmo0WiT50RIMMtk5g" ⚠️="baserCMS組み込み時は削除してください"></script>',
	);
}
