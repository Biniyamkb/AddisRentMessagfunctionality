<script setup lang="ts">
import { ref, watch, computed } from "vue";
import cloneDeep from "lodash.clonedeep";

// --- UI Component Imports ---
import Button from "./ui/Button.vue";
import Input from "./ui/Input.vue";
import Label from "./ui/Label.vue";
import Card from "./ui/Card.vue";
import CardContent from "./ui/CardContent.vue";
import CardHeader from "./ui/CardHeader.vue";
import CardTitle from "./ui/CardTitle.vue";
import Avatar from "./ui/Avatar.vue";
import AvatarImage from "./ui/AvatarImage.vue";
import AvatarFallback from "./ui/AvatarFallback.vue";
import Badge from "./ui/Badge.vue";
import Slider from "./ui/Slider.vue";

import {
  User,
  DollarSign,
  Heart,
  Shield,
  Camera,
  Save,
  Star,
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Edit3,
  CheckCircle,
} from "lucide-vue-next"; // <-- Corrected package name

// --- TypeScript Interfaces ---
interface TenantData {
  name: string;
  occupation: string;
  budget: { min: number; max: number };
  preferences: string[];
  avatar: string;
  verified: boolean;
}

// --- Props and Emits ---
const props = defineProps<{ tenantData: TenantData }>();
const emit = defineEmits<{
  (e: "update:data", data: TenantData): void;
  (e: "navigate", view: "profile" | "messages"): void;
}>();

// --- Data ---
const availablePreferences = [
  "Pet-friendly",
  "Parking",
  "Modern kitchen",
  "Laundry in unit",
  "Balcony/Patio",
  "Gym access",
  "Pool",
  "Air conditioning",
  "Dishwasher",
  "Walk-in closet",
  "Hardwood floors",
  "Near public transport",
];

// --- Reactive State ---
const editMode = ref(false);
const formData = ref<TenantData>(cloneDeep(props.tenantData));

// --- Writable Computed for Slider ---
const budgetRange = computed({
  get: (): [number, number] => [
    formData.value.budget.min,
    formData.value.budget.max,
  ],
  set: (newValue: [number, number]) => {
    formData.value.budget.min = newValue[0];
    formData.value.budget.max = newValue[1];
  },
});

watch(
  () => props.tenantData,
  (newData) => {
    formData.value = cloneDeep(newData);
  },
  { deep: true }
);

// --- Methods ---
const handleSave = () => {
  emit("update:data", formData.value);
  editMode.value = false;
};
const handleCancel = () => {
  formData.value = cloneDeep(props.tenantData);
  editMode.value = false;
};
const togglePreference = (preference: string) => {
  if (!editMode.value) return;
  const preferences = formData.value.preferences;
  const index = preferences.indexOf(preference);
  if (index > -1) preferences.splice(index, 1);
  else preferences.push(preference);
};
const getInitials = (name: string) =>
  name
    .split(" ")
    .map((n) => n[0])
    .join("");
</script>
<template>
  <div class="p-4 pb-24 space-y-6">
    <!-- Profile Header -->
    <Card class="bg-white/80 backdrop-blur-sm">
      <CardContent class="p-6">
        <div class="flex flex-col items-center text-center space-y-4">
          <div class="relative">
            <Avatar class="w-24 h-24 ring-4 ring-primary/20">
              <AvatarImage :src="formData.avatar" :alt="formData.name" />
              <AvatarFallback class="bg-primary/10 text-primary text-2xl">{{
                getInitials(formData.name)
              }}</AvatarFallback>
            </Avatar>
            <Button
              v-if="editMode"
              size="sm"
              class="absolute -bottom-2 -right-2 rounded-full w-8 h-8 p-0"
              ><Camera class="w-4 h-4"
            /></Button>
          </div>
          <div class="space-y-2">
            <div class="flex items-center gap-2 justify-center">
              <h2 class="text-2xl font-bold">{{ formData.name }}</h2>
              <Badge
                v-if="tenantData.verified"
                class="bg-primary/10 text-primary border-primary/20"
                ><Shield class="w-3 h-3 mr-1" />Verified</Badge
              >
            </div>
            <p class="text-muted-foreground">{{ formData.occupation }}</p>
          </div>
          <div class="flex gap-2">
            <Button v-if="!editMode" @click="editMode = true"
              ><Edit3 class="w-4 h-4 mr-2" />Edit Profile</Button
            >
            <template v-else>
              <Button @click="handleSave"
                ><Save class="w-4 h-4 mr-2" />Save Changes</Button
              >
              <Button variant="outline" @click="handleCancel">Cancel</Button>
            </template>
          </div>
        </div>
      </CardContent>
    </Card>

    <!-- Personal Information -->
    <Card class="bg-white/80">
      <CardHeader
        ><CardTitle class="flex items-center gap-2"
          ><User class="w-5 h-5 text-primary" /> Personal Information</CardTitle
        ></CardHeader
      >
      <CardContent class="space-y-4">
        <div>
          <Label for="name">Full Name</Label
          ><Input id="name" v-model="formData.name" :disabled="!editMode" />
        </div>
        <div>
          <Label for="occupation">Occupation</Label
          ><Input
            id="occupation"
            v-model="formData.occupation"
            :disabled="!editMode"
          />
        </div>
        <div>
          <Label for="email">Email</Label
          ><Input
            id="email"
            type="email"
            value="alex.johnson@email.com"
            :disabled="!editMode"
          />
        </div>
        <div>
          <Label for="phone">Phone Number</Label
          ><Input id="phone" value="+251 911 123 456" :disabled="!editMode" />
        </div>
      </CardContent>
    </Card>

    <!-- Budget Range -->
    <Card class="bg-white/80">
      <CardHeader
        ><CardTitle class="flex items-center gap-2"
          ><DollarSign class="w-5 h-5 text-primary" /> Budget Range</CardTitle
        ></CardHeader
      >
      <CardContent class="space-y-4">
        <div class="flex justify-between items-center">
          <span class="text-sm text-muted-foreground">Monthly rent budget</span
          ><span class="font-medium"
            >${{ formData.budget.min }} - ${{ formData.budget.max }}</span
          >
        </div>
        <Slider
          v-model="budgetRange"
          :max="5000"
          :min="500"
          :step="50"
          :disabled="!editMode"
        />
        <div class="flex justify-between text-sm text-muted-foreground">
          <span>$500</span><span>$5,000</span>
        </div>
      </CardContent>
    </Card>

    <!-- Rental Preferences -->
    <Card class="bg-white/80">
      <CardHeader
        ><CardTitle class="flex items-center gap-2"
          ><Heart class="w-5 h-5 text-primary" /> Rental Preferences</CardTitle
        ></CardHeader
      >
      <CardContent>
        <div class="grid grid-cols-2 sm:grid-cols-3 gap-2">
          <Button
            v-for="preference in availablePreferences"
            :key="preference"
            :variant="
              formData.preferences.includes(preference) ? 'default' : 'outline'
            "
            size="sm"
            @click="togglePreference(preference)"
            :disabled="!editMode"
            :class="[
              'justify-start text-sm h-auto py-2 px-3',
              formData.preferences.includes(preference)
                ? 'bg-primary/10 text-primary border-primary/20 hover:bg-primary/20'
                : 'hover:bg-muted',
            ]"
            >{{ preference }}</Button
          >
        </div>
      </CardContent>
    </Card>
  </div>
</template>
