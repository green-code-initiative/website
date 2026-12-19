<template>
  <AppSection :title="title" :id="sectionId">
    <form @submit.prevent="submitForm" aria-label="Formulaire de contact">
      <div class="form-field">
        <span class="text-label" id="i-am">Je suis :</span>
        <AppRadioGroup
          v-model="type"
          name="type"
          :items="typeItems"
          labelledby="i-am"
        />
      </div>

      <Selectfield
        id="subject"
        name="subject"
        v-model="subject"
        label="Je souhaite :"
        :items="currentOptions"
      />

      <Textfield
        id="entity-name"
        name="name"
        label="Nom de l'entreprise / Personne"
      />

      <Fieldset>
        <Textfield
          id="email"
          name="email"
          type="email"
          label="E-mail * :"
          required
          autocomplete="email"
        />
        <Textfield
          id="phone"
          name="phone"
          type="tel"
          label="Téléphone :"
          autocomplete="tel"
        />
      </Fieldset>

      <Textfield id="message" name="message" label="Message" />

      <div class="form-submit">
        <Alert v-if="error" variant="error">{{ error }}</Alert>
        <Alert v-if="success" variant="success">{{ success }}</Alert>
        <AppButton
          type="submit"
          variant="primary"
          text="Envoyer"
          aria-label="Envoyer le formulaire de contact"
        />
      </div>

      <client-only>
        <captcha />
      </client-only>
    </form>
  </AppSection>
</template>

<script lang="ts" setup>
import Alert from "@/components/shared/AppAlert.vue";
import AppButton from "@/components/shared/AppButton.vue";
// TODO Maybe we can import it only if form has been touched?
import Captcha from "@/components/shared/form/AppCaptcha.vue";
import Fieldset from "@/components/shared/form/AppFieldset.vue";
import AppRadioGroup from "@/components/shared/form/AppRadioGroup.vue";
import Selectfield from "@/components/shared/form/AppSelectfield.vue";
import Textfield from "@/components/shared/form/AppTextfield.vue";
import { post } from "@/util/fetch";
import { extractFormData, validatePhone } from "@/util/form";
import { computed, ref, watch } from "vue";
import AppSection from "../AppSection.vue";

interface ContactFormProps {
  title: string;
  individualOptions: string[];
  organizationOptions: string[];
  sectionId?: string;
}

const props = withDefaults(defineProps<ContactFormProps>(), {
  sectionId: "contact",
});

const error = ref("");
const success = ref("");

const submitForm = async (event: Event) => {
  const form = event.target as HTMLFormElement;
  const formData = extractFormData(form);

  if (validatePhone(formData.phone as string, error)) {
    try {
      await post("contact", formData);
      success.value = "Votre demande a bien été enregistrée";
      form.reset();
    } catch {
      error.value = "Erreur d'envoi, veuillez réessayer plus tard.";
    }
  }
};

const typeItems = [
  { id: "individu", label: "Un individu" },
  { id: "organisation", label: "Une organisation" },
];
const type = ref("individu");
const subject = ref(props.individualOptions[0] || "");

const currentOptions = computed(() => {
  return type.value === "individu"
    ? props.individualOptions
    : props.organizationOptions;
});

watch(type, (newValue) => {
  if (newValue === "individu") {
    subject.value = props.individualOptions[0] || "";
  } else if (newValue === "organisation") {
    subject.value = props.organizationOptions[0] || "";
  }
});
</script>

<style scoped lang="scss">
form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin: 0 2rem;
}

.text-label {
  color: hsl(var(--text-secondary));
  font-size: 18px;
  font-weight: 900;
  outline: none;
}

.form-field {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-submit {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}

@media (min-width: 768px) {
  form {
    width: 768px;
  }
}
</style>
