function TableItem({ nama,nilai_pekanan, nilai_bulanan, nilai_akhir, kehadiran}){

    const statusKelulusan = nilai_akhir >= 75 && kehadiran >= 80 ? 'lulus' : 'tidak lulus' 

    return (
        <tr>
        <td>Nama: {nama}</td>
        <td>Nilai Pekanan {nilai_pekanan}</td>
        <td>Nilai Bulanan {nilai_bulanan}</td>
        <td>Nilai Akhir {nilai_akhir}</td>
        <td>Kehadiran {kehadiran}</td>
        <td>Status {statusKelulusan}</td>
        </tr>

    )
}

export default TableItem;