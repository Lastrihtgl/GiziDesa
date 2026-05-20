<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class IntervensiRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'wilayah_id' => ['required', 'integer', 'exists:wilayah,id'],
            'periode' => ['required', 'string', 'max:20'],
            'jenis_intervensi' => [
                'required',
                'in:edukasi_gizi,kunjungan_kader,bantuan_pangan,pendampingan_ibu_hamil,perbaikan_sanitasi,rujukan_layanan_kesehatan,lainnya',
            ],
            'judul' => ['required', 'string', 'max:150'],
            'deskripsi' => ['nullable', 'string'],
            'tanggal_intervensi' => ['required', 'date'],
            'status' => ['required', 'in:direncanakan,berjalan,selesai,dibatalkan'],
            'hasil_intervensi' => ['nullable', 'string'],
            'catatan' => ['nullable', 'string'],
        ];
    }

    public function messages(): array
    {
        return [
            'wilayah_id.required' => 'Wilayah wajib dipilih.',
            'wilayah_id.exists' => 'Wilayah tidak ditemukan.',
            'periode.required' => 'Periode wajib diisi.',
            'jenis_intervensi.required' => 'Jenis intervensi wajib dipilih.',
            'jenis_intervensi.in' => 'Jenis intervensi tidak valid.',
            'judul.required' => 'Judul intervensi wajib diisi.',
            'tanggal_intervensi.required' => 'Tanggal intervensi wajib diisi.',
            'tanggal_intervensi.date' => 'Tanggal intervensi harus berupa tanggal yang valid.',
            'status.required' => 'Status intervensi wajib diisi.',
            'status.in' => 'Status intervensi tidak valid.',
        ];
    }
}