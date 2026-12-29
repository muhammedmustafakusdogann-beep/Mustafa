import { Ic, Sayfa } from '@/components/sayfa';
import { Dugme, T } from '@/components/ui';

export default function Yok() {
  return (
    <Sayfa geri="/">
      <Ic style={{ paddingVertical: 60, gap: 16, alignItems: 'flex-start' }}>
        <T b="b1">Bu sayfa yok</T>
        <T>Bağlantı eski olabilir. İlanlar sayfasından devam edebilirsiniz.</T>
        <Dugme href="/ilanlar" tip="lacivert">İlanlara git</Dugme>
      </Ic>
    </Sayfa>
  );
}
