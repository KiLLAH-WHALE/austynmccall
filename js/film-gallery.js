/**
 * Film Gallery - Loads and displays film photography images
 */

(function() {
  'use strict';
  
  // Film gallery images - extracted from Squarespace
  const filmImages = [
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/0038cce5-e12f-465d-9a19-f9e52f79a6fb/IMG_3744+2.JPG?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/01329029-c8d2-4621-a6e6-940cbaef408b/IMG_7146.jpg?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/081a07b7-4342-48ad-b3d2-8b3733ef34b3/Screenshot+2025-12-05+at+11.18.51%E2%80%AFAM.png?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/0d76cf11-6a06-4849-ac30-99597234423f/Screenshot+2025-12-05+at+11.05.28%E2%80%AFAM.png?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/11239db5-d3e9-48d4-aaf7-5853168b240c/Screenshot+2025-12-05+at+11.06.01%E2%80%AFAM.png?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/1139d615-c113-4fc0-8353-33cc9eab96b6/Screenshot+2025-12-05+at+11.10.33%E2%80%AFAM.png?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/121f0491-d74c-44e9-b3bd-0c3b3d0c132d/Screenshot+2025-12-05+at+11.13.12%E2%80%AFAM.png?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/13ac2aef-8887-480d-92a3-7022f264a606/Screenshot+2025-12-05+at+11.17.51%E2%80%AFAM.png?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/1783579815411-CYFA0F9R2IY30I679GHA/000048240009.jpg?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/1783579885881-W19I1IXNVGL5MVVVKUNF/IMG_0476%2B2.jpg?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/1787418113257-UV22H4738Y8UNFPYVOUB/img20260814_22461063.jpg?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/193919a9-78ed-434c-ba77-06857f5932c2/Screenshot+2025-12-05+at+11.23.12%E2%80%AFAM.png?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/19d3f82f-8c91-4ae2-8cf5-031c579e9b24/Screenshot+2025-12-05+at+11.03.28%E2%80%AFAM.png?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/1dcab91b-77e2-4a55-8771-9c2b55dea759/IMG_4696+2.JPG?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/1f6fdf73-636b-46c2-a7a5-ede47f075e8e/IMG_4709.jpg?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/20a6fcd2-b945-43c8-affb-3cb8ebf10820/IMG_4679+2.jpg?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/2219521f-2a90-44b5-b29a-4bbc1999059f/Screenshot+2025-12-05+at+10.59.12%E2%80%AFAM.png?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/22b3e721-eb98-4953-bf76-0ef7be81c169/000048240033.jpg?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/23c7d792-f032-4b92-be6d-42e071158d0f/Screenshot+2025-12-05+at+11.03.55%E2%80%AFAM.png?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/262b5357-01b4-4210-8748-81a4c3419582/Screenshot+2025-12-05+at+11.07.40%E2%80%AFAM.png?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/269c88d9-3942-42b3-a435-1dd390db26fc/Screenshot+2025-12-05+at+11.09.25%E2%80%AFAM.png?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/29b40c36-0138-4556-8441-e843dd3bb55a/Screenshot+2025-12-05+at+10.59.30%E2%80%AFAM.png?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/2bc18b12-78d0-4ad5-8a25-55450d06a79b/IMG_7120.jpg?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/2e636a49-ba42-4d82-9838-c6cfb8e0166c/IMG_7133.jpg?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/31f6ff9f-289b-4728-aa8c-b56b774db3e4/Screenshot+2025-12-05+at+11.19.16%E2%80%AFAM.png?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/3796a277-a689-4613-948f-4fba93ce83d3/Screenshot+2025-12-05+at+10.59.49%E2%80%AFAM.png?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/3b318a0a-630f-4b99-8777-275a54b41838/IMG_5990+2.JPG?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/3dba6086-c087-4ff5-a250-df7a5c0dd851/Screenshot+2025-12-05+at+11.20.19%E2%80%AFAM.png?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/3e011bcb-7777-49ac-b0ac-30d72ec313a3/Screenshot+2025-12-05+at+11.19.40%E2%80%AFAM.png?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/3e618ea6-4afa-419a-802c-b677e3244080/Screenshot+2025-12-05+at+11.20.32%E2%80%AFAM.png?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/42b8e64d-9116-4c32-8100-2a02ba191d7e/000048240022.jpg?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/4377523d-5c3c-4216-9ac3-57c550667f72/IMG_3738+2.JPG?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/43ef6c42-577f-4791-a97e-8e7bd6524888/Screenshot+2025-12-05+at+11.24.01%E2%80%AFAM.png?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/4551bf81-b746-41b1-989f-6ad7ef8b150f/Screenshot+2025-12-05+at+11.08.51%E2%80%AFAM.png?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/47076084-2656-458d-b8f7-974646b31ea9/IMG_3742+2.jpg?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/477a8775-e5a0-432e-8c44-061bc633eb42/Screenshot+2025-12-05+at+11.05.41%E2%80%AFAM.png?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/48427f36-2be3-4695-881e-836f4b2e7119/IMG_3736+2.JPG?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/4a947cfd-9798-4360-af92-b3b5ada95403/Screenshot+2025-12-05+at+11.03.02%E2%80%AFAM.png?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/4b520093-d9c9-4bba-8680-291ae228c574/Screenshot+2025-12-05+at+11.15.47%E2%80%AFAM.png?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/4b5937b9-8758-458f-87ac-e80443d5ec5a/IMG_7131.jpg?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/4d69420a-b061-4473-a2e7-70ab3c1b124b/Screenshot+2025-12-05+at+11.15.22%E2%80%AFAM.png?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/4e4cc7cd-cb73-467e-b510-7be951e98c79/IMG_3748+2.jpg?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/4feffb72-cd1e-48cc-ad87-bd043cf71b2a/IMG_4718+2.jpg?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/50aa73d4-52f0-4476-8b29-acf3eafbed27/IMG_7136.jpg?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/5222eed7-d76a-4823-b45c-c44be92653ac/Screenshot+2025-12-05+at+11.16.06%E2%80%AFAM.png?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/561b2eba-5ebc-4d50-8bcf-3def241c2ab1/Screenshot+2025-12-05+at+11.23.24%E2%80%AFAM.png?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/5651dd0d-4f6e-4056-9ed6-2fb881537043/IMG_3743+2.jpg?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/575af7f9-f133-404a-9189-6a7d42e2fb3a/IMG_4684+2.jpg?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/58bc25dc-ef60-449d-b1dd-11742b3665b0/Screenshot+2025-12-05+at+11.24.19%E2%80%AFAM.png?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/58dc21b7-e4e8-470f-9286-ce448401824b/Screenshot+2025-12-05+at+11.07.59%E2%80%AFAM.png?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/5c14b0e9-6504-4932-aac9-07b039b49684/IMG_4681+2.jpg?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/5d1c5a9c-4951-40b1-a0d8-378a75cb8fd6/IMG_4711+2.jpg?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/63be40ec-a8a7-40b0-9fae-4aab30cb0f8f/000048240018.jpg?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/63ea7a36-4618-48cb-8873-422b280ca735/IMG_3726+2.JPG?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/65edf263-f9b2-4b04-9644-c7e53e055c56/IMG_4725+2.jpg?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/6fb5887d-0739-4bfe-9b04-6700e818287a/Screenshot+2025-12-05+at+11.00.49%E2%80%AFAM.png?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/7372b027-cbf1-4a61-bedf-c18f5512833b/Screenshot+2025-12-05+at+11.19.28%E2%80%AFAM.png?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/7484cb0b-2fa4-4933-b5f4-d4d54c4d465f/Screenshot+2025-12-05+at+11.20.56%E2%80%AFAM.png?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/799d4ec8-7508-443e-95e5-c79854526e40/IMG_5968+2.jpg?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/7a56e5f2-84f6-4d5c-ab5e-319b337c816e/IMG_7122.jpg?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/7c357b83-3dac-4e96-a6ea-3b8302c39ef7/Screenshot+2025-12-05+at+11.02.03%E2%80%AFAM.png?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/7cefbc02-7691-4d6f-a8e4-ef141275aa3e/IMG_4704.jpg?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/7ed4279c-9520-4a41-9a7e-31f48016b298/Screenshot+2025-12-05+at+11.02.27%E2%80%AFAM.png?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/7ee57890-9230-4b44-93ae-6d9a2685053a/IMG_4715+2.jpg?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/804864d4-caa4-40d2-b622-24395ed19cc7/IMG_7143.jpg?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/82a61199-e308-4fee-888d-5e156dd341d8/Screenshot+2025-12-05+at+11.01.37%E2%80%AFAM.png?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/854315d5-bee2-4347-b960-3a226b24f348/IMG_5976+3.jpg?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/859c5f36-f3fd-4a28-87c7-9707dba1f385/IMG_4717+2.jpg?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/85a40815-379f-4dec-8774-ae7e4fea00c4/IMG_4691+2.jpg?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/877571f2-fa55-4a73-a986-48b84a770500/Screenshot+2025-12-05+at+11.13.26%E2%80%AFAM.png?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/8843f45a-68e9-4c37-b602-e5d5582deb60/000048240003.jpg?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/8c0bbe30-f819-4bc8-a5d8-1513f5cd1c63/Screenshot+2025-12-05+at+11.22.44%E2%80%AFAM.png?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/8e721803-8e2c-4568-969d-8e9e56a75c74/IMG_5971+2.jpg?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/8f8c40be-4391-4037-bd9d-b64f8ab2b502/IMG_4720+2.jpg?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/9407c07b-c24b-488f-a126-4db6b09e3f08/IMG_4689+2.jpg?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/9469b136-af32-4675-8382-da2b2a475b47/Screenshot+2025-12-05+at+11.07.04%E2%80%AFAM.png?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/9911565d-f132-49f1-8f5e-b26d01f893b9/IMG_0477.jpg?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/99da2e71-7255-473c-a6e9-3b3ed22cf14b/IMG_4722+2.jpg?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/9c449f38-94d9-4907-a65f-41c855869d4c/Screenshot+2025-12-05+at+11.08.39%E2%80%AFAM.png?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/a0d6b899-c96c-4927-885e-b9c184061adc/Screenshot+2025-12-05+at+11.08.21%E2%80%AFAM.png?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/a228a16d-0b21-4991-9d18-9dbc8b0ffe03/Screenshot+2025-12-05+at+11.10.00%E2%80%AFAM.png?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/a2a4091e-ba7f-4792-bd6c-d182feb9e7d8/Screenshot+2025-12-05+at+11.15.05%E2%80%AFAM.png?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/a34118a5-5f35-41a1-a5fa-73cabb2922ea/Screenshot+2025-12-05+at+11.03.41%E2%80%AFAM.png?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/a5d49c76-99e6-4d12-9fb9-66e3741c53a9/IMG_4723.jpg?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/a84335e1-a29c-49f4-8531-f90b5070dc7c/IMG_3747+2.jpg?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/a85d6d8c-9082-4db3-97f2-0816b0eaf41c/IMG_4727+2.jpg?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/aa1b40ad-38e6-4b60-b7ff-35f429f27c5d/IMG_7137.jpg?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/ae591b77-d974-409b-872b-be81a0bcc1c9/Screenshot+2025-12-05+at+11.21.47%E2%80%AFAM.png?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/af6ae6df-475d-4769-9390-92bf129cd585/IMG_7140.jpg?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/b1423689-c467-49f3-be18-6b2eda8bf450/IMG_7116.jpg?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/b2a11c85-272c-4656-8a8c-5f550b7d92f1/IMG_3731+2.JPG?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/b3f566da-a60b-4129-8f72-9c852f02b3a2/IMG_4695.jpg?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/b7d06402-ccbd-4308-8205-2d4368253f65/000048240002.jpg?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/b85441bc-8c18-4f5d-ac83-f636d25f6680/IMG_4674+2.jpg?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/baa0d788-090a-4d17-9039-6261cf84edb3/Screenshot+2025-12-05+at+11.25.10%E2%80%AFAM.png?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/bb33b53f-7ada-46c7-9556-36e08e7f1dc6/000048240031.jpg?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/becb6dc1-cb0d-471e-b48e-b39d1263eb25/Screenshot+2025-12-05+at+11.18.27%E2%80%AFAM.png?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/c22c61b9-f350-4cff-9b2f-e5894fe6358d/Screenshot+2025-12-05+at+11.01.02%E2%80%AFAM.png?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/c23ea712-50f4-42c8-9bbb-738eb1c2f8dc/IMG_7127.jpg?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/c352ee94-76fa-49b4-bc7c-2a42787f1612/Screenshot+2025-12-05+at+11.23.40%E2%80%AFAM.png?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/c724ebc8-3313-4fac-9409-f8e150d1bdfa/IMG_4712+2.jpg?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/cb4d1446-eba7-44de-93c8-90b178f9eec0/Screenshot+2025-12-05+at+11.21.26%E2%80%AFAM.png?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/cc3cfb72-8531-40d5-85b4-d4948a2f6b9a/IMG_3732+2.JPG?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/d47399bd-2e6b-4874-b237-37c97cbc2dc4/IMG_4682+2.jpg?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/d679d00e-9c54-4405-ad6c-8be5776f9056/IMG_7124.jpg?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/d9cf8f53-ff18-4c7f-9634-59480f2b9853/IMG_7144+3.jpg?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/dbfc78fe-b541-477a-84fb-4aea1e21a816/Screenshot+2025-12-05+at+11.00.15%E2%80%AFAM.png?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/defb9ddd-4335-4da1-8a26-f6b896176ee4/Screenshot+2025-12-05+at+11.02.44%E2%80%AFAM.png?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/e1277e3f-d02f-4314-be75-23216be13283/IMG_4721.jpg?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/eb055498-1106-4da9-8cdc-dd57de5bcb22/Screenshot+2025-12-05+at+11.13.42%E2%80%AFAM.png?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/ecb30354-12fb-4e17-9927-696f9b369517/Screenshot+2025-12-05+at+11.18.11%E2%80%AFAM.png?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/f1c61617-b017-48b9-a973-dea7452fe16f/IMG_0508.jpg?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/f22711b2-04fe-42fd-995b-8769e6e28cd5/Screenshot+2025-12-05+at+11.06.18%E2%80%AFAM.png?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/f4ef82c7-a88b-4bbb-a98c-47feaf40df08/IMG_7128.jpg?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/f6366cf3-9d35-484d-8e93-31f35f1bce1a/IMG_4673.jpg?format=1500w', alt: 'Film photograph' },
    { src: 'https://images.squarespace-cdn.com/content/v1/5fbb252f7472891c5bca2bf5/f8959373-602a-4ea4-b81e-4935223eb626/Screenshot+2025-12-05+at+11.14.19%E2%80%AFAM.png?format=1500w', alt: 'Film photograph' }
  ];
  
  function initFilmGallery() {
    const galleryContainer = document.getElementById('film-gallery');
    if (!galleryContainer) return;
    
    // Create document fragment for performance
    const fragment = document.createDocumentFragment();
    
    filmImages.forEach((image, index) => {
      const figure = document.createElement('figure');
      figure.className = 'gallery-item';
      figure.setAttribute('role', 'listitem');
      figure.style.animationDelay = `${index * 20}ms`;
      
      const img = document.createElement('img');
      img.src = image.src;
      img.alt = image.alt;
      img.loading = 'lazy';
      img.decoding = 'async';
      
      figure.appendChild(img);
      fragment.appendChild(figure);
    });
    
    galleryContainer.appendChild(fragment);
  }
  
  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initFilmGallery);
  } else {
    initFilmGallery();
  }
})();