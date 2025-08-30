export interface ImproveCaptionRequest {
caption: string;
style: 'Instagram' | 'LinkedIn' | 'Twitter' | 'Generic';
}
export interface ImproveCaptionResponse {
improvedCaption: string;
}