<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class DataRisikoRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $dataRisikoId = $this->route('data_risiko')?->id;

        return [
            'wilayah_id' => [
                'required',
                'integer',
                'exists:wilayah,id',
            ],
            'periode' => [
                'required',
                'string',
                'max:20',
                Rule::unique('data_risikos', 'periode')
                    ->where(fn ($query) => $query->where('wilayah_id', $this->wilayah_id))
                    ->ignore($dataRisikoId),
            ],

            'jumlah_ibu_hamil' => ['required', 'integer', 'min:0'],
            'jumlah_ibu_hamil_kek' => ['required', 'integer', 'min:0', 'lte:jumlah_ibu_hamil'],
            'jumlah_ibu_hamil_anc_tidak_rutin' => ['required', 'integer', 'min:0', 'lte:jumlah_ibu_hamil'],

            'akses_air_bersih' => ['required', 'in:baik,cukup,buruk'],
            'kondisi_sanitasi' => ['required', 'in:baik,cukup,buruk'],
            'tingkat_ekonomi' => ['required', 'in:rendah,sedang,tinggi'],
            'akses_layanan_kesehatan' => ['required', 'in:mudah,sedang,sulit'],
            'pemanfaatan_pangan_lokal' => ['required', 'in:baik,cukup,kurang'],

            'catatan' => ['nullable', 'string'],
        ];
    }

    public function messages(): array
    {
        return [
            'wilayah_id.required' => 'Wilayah wajib dipilih.',
            'wilayah_id.exists' => 'Wilayah tidak ditemukan.',
            'periode.required' => 'Periode wajib diisi.',
            'periode.unique' => 'Data risiko untuk wilayah dan periode ini sudah tersedia.',

            'jumlah_ibu_hamil.required' => 'Jumlah ibu hamil wajib diisi.',
            'jumlah_ibu_hamil_kek.required' => 'Jumlah ibu hamil KEK wajib diisi.',
            'jumlah_ibu_hamil_anc_tidak_rutin.required' => 'Jumlah ibu hamil dengan ANC tidak rutin wajib diisi.',
            'jumlah_ibu_hamil_kek.lte' => 'Jumlah ibu hamil KEK tidak boleh melebihi jumlah ibu hamil.',
            'jumlah_ibu_hamil_anc_tidak_rutin.lte' => 'Jumlah ibu hamil dengan ANC tidak rutin tidak boleh melebihi jumlah ibu hamil.',

            'akses_air_bersih.in' => 'Akses air bersih harus bernilai baik, cukup, atau buruk.',
            'kondisi_sanitasi.in' => 'Kondisi sanitasi harus bernilai baik, cukup, atau buruk.',
            'tingkat_ekonomi.in' => 'Tingkat ekonomi harus bernilai rendah, sedang, atau tinggi.',
            'akses_layanan_kesehatan.in' => 'Akses layanan kesehatan harus bernilai mudah, sedang, atau sulit.',
            'pemanfaatan_pangan_lokal.in' => 'Pemanfaatan pangan lokal harus bernilai baik, cukup, atau kurang.',
        ];
    }
}