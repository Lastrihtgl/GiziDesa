<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class PanganLokalRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $panganLokalId = $this->route('pangan_lokal')?->id;

        return [
            'nama_pangan' => [
                'required',
                'string',
                'max:100',
                Rule::unique('pangan_lokals', 'nama_pangan')->ignore($panganLokalId),
            ],
            'kategori' => ['nullable', 'string', 'max:100'],
            'manfaat_gizi' => ['required', 'string'],
            'kandungan_utama' => ['nullable', 'string'],
            'estimasi_harga' => ['nullable', 'numeric', 'min:0'],
            'satuan_harga' => ['nullable', 'string', 'max:50'],
            'cara_pemanfaatan' => ['nullable', 'string'],
            'is_active' => ['nullable', 'boolean'],
        ];
    }

    public function messages(): array
    {
        return [
            'nama_pangan.required' => 'Nama pangan lokal wajib diisi.',
            'nama_pangan.unique' => 'Nama pangan lokal sudah terdaftar.',
            'manfaat_gizi.required' => 'Manfaat gizi wajib diisi.',
            'estimasi_harga.numeric' => 'Estimasi harga harus berupa angka.',
        ];
    }
}