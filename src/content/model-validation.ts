// Grounded in the original Assignment 5.3 report and corroborated saved notebook.
// Historical outputs are not new experiments or evidence of clinical validation.
export const modelValidationArtifact = {
  "title": "Model Validation and Verification",
  "document": {
    "href": "/artifacts/raju-model-validation-verification.docx",
    "filename": "Raju_Vasanth_Geethan_5.3_Model_Validation_and_Verification.docx"
  },
  "repositoryHref": "https://github.com/vasanthgeethanraju/CS597_Deep_Learning_Project",
  "notebookHref": "https://github.com/vasanthgeethanraju/CS597_Deep_Learning_Project/blob/master/cnn-facial-skin-disease-classification.ipynb",
  "tools": [
    "Python",
    "TensorFlow",
    "Keras",
    "GitHub",
    "ChatGPT",
    "Microsoft Word"
  ],
  "historicalResults": [
    {
      "model": "Traditional neural network",
      "accuracy": "43.02%"
    },
    {
      "model": "Custom CNN",
      "accuracy": "75.58%"
    },
    {
      "model": "Pretrained VGG16",
      "accuracy": "27.91%"
    }
  ],
  "findings": [
    {
      "topic": "Validation and final testing",
      "evidence": "README: 80/10/10 split. Main CNN notebook: 791 training images, 86 test images; the test generator is also validation_data.",
      "recommendation": "I would reserve an independent final test set, use stratified cross-validation on development data, and group by patient if identifiers exist."
    },
    {
      "topic": "Class-level and subgroup errors",
      "evidence": "Vitiligo: 376 of 877 images. No per-class precision, recall, macro F1, confusion matrix, or skin-tone results are supplied.",
      "recommendation": "I would measure per-class errors and skin-tone recall when reliable labels exist; aggregate accuracy cannot establish fairness."
    },
    {
      "topic": "VGG16 configuration",
      "evidence": "Three-unit sigmoid output, inputs rescaled to 0–1, and 27.91% saved accuracy.",
      "recommendation": "I would check VGG preprocessing and test softmax for the three exclusive classes. Neither is a confirmed cause of the low score."
    },
    {
      "topic": "Augmentation comparison",
      "evidence": "README: 62% on raw data, about 75% after augmentation; identical evaluation conditions are not established.",
      "recommendation": "I would compare under identical conditions before attributing gains to augmentation, which does not add independent patients."
    }
  ],
  "references": [
    {
      "citation": "Daneshjou, R., Vodrahalli, K., Novoa, R. A., Jenkins, M., Liang, W., Rotemberg, V., Ko, J., Swetter, S. M., Bailey, E. E., Gevaert, O., Mukherjee, P., Phung, M., Yekrang, K., Fong, B., Sahasrabudhe, R., Allerup, J. A. C., Okata-Karigane, U., Zou, J., & Chiou, A. (2022). Disparities in dermatology AI performance on a diverse, curated clinical image set. Science Advances, 8(31), eabq6147.",
      "href": "https://doi.org/10.1126/sciadv.abq6147"
    },
    {
      "citation": "Keras. (n.d.). VGG16 and VGG19 models.",
      "href": "https://keras.io/api/applications/vgg/vgg_models/"
    },
    {
      "citation": "Raju, V. G. (n.d.). CS597 Deep Learning Project [Source code]. GitHub.",
      "href": "https://github.com/vasanthgeethanraju/CS597_Deep_Learning_Project"
    },
    {
      "citation": "Scikit-learn developers. (n.d.). Common pitfalls and recommended practices. Scikit-learn.",
      "href": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "citation": "Tabassi, E. (2023). Artificial intelligence risk management framework (AI RMF 1.0) (NIST AI 100-1). National Institute of Standards and Technology.",
      "href": "https://doi.org/10.6028/NIST.AI.100-1"
    },
    {
      "citation": "Tian, M., & Raju, V. G. (2018). Skin disease identification [Unpublished course project report]. Boise State University.",
      "href": null
    }
  ]
};
