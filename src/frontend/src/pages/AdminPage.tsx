import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Loader2, LogOut, Pencil, Plus, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import type {
  ServiceListingEntry,
  ServiceListingEntryInternal,
} from "../backend";
import { ExternalBlob } from "../backend";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useContactSubmissions,
  useCreateService,
  useDeleteService,
  useIsAdmin,
  useServiceListings,
  useSiteSettings,
  useUpdateService,
  useUpdateSiteSettings,
} from "../hooks/useQueries";

// ── Service form types ────────────────────────────────────────────────────
interface ServiceFormData {
  title: string;
  shortDescription: string;
  longDescription: string;
  videoUrl: string;
  displayOrder: string;
  photoFile: File | null;
  existingPhotoUrl: string;
}

const emptyServiceForm = (): ServiceFormData => ({
  title: "",
  shortDescription: "",
  longDescription: "",
  videoUrl: "",
  displayOrder: "1",
  photoFile: null,
  existingPhotoUrl: "",
});

function serviceToForm(s: ServiceListingEntry): ServiceFormData {
  return {
    title: s.title,
    shortDescription: s.shortDescription,
    longDescription: s.longDescription,
    videoUrl: s.videoUrl,
    displayOrder: String(s.displayOrder),
    photoFile: null,
    existingPhotoUrl: s.photo?.getDirectURL() ?? "",
  };
}

async function formToInternal(
  f: ServiceFormData,
  id: string,
): Promise<ServiceListingEntryInternal> {
  let photo: ExternalBlob | undefined = undefined;
  if (f.photoFile) {
    const bytes = new Uint8Array(await f.photoFile.arrayBuffer());
    photo = ExternalBlob.fromBytes(bytes);
  } else if (f.existingPhotoUrl) {
    photo = ExternalBlob.fromURL(f.existingPhotoUrl);
  }
  return {
    id,
    title: f.title,
    shortDescription: f.shortDescription,
    longDescription: f.longDescription,
    videoUrl: f.videoUrl,
    displayOrder: BigInt(Number(f.displayOrder) || 1),
    photo,
  };
}

// ── Admin Page ────────────────────────────────────────────────────────────────
export default function AdminPage() {
  const { login, clear, loginStatus, identity, isInitializing } =
    useInternetIdentity();
  const { data: isAdmin, isLoading: adminLoading } = useIsAdmin();
  const { data: services, isLoading: servicesLoading } = useServiceListings();
  const { data: contacts, isLoading: contactsLoading } =
    useContactSubmissions();
  const { data: settings, isLoading: settingsLoading } = useSiteSettings();

  const createService = useCreateService();
  const updateService = useUpdateService();
  const deleteService = useDeleteService();
  const updateSettings = useUpdateSiteSettings();

  const [serviceDialog, setServiceDialog] = useState<{
    open: boolean;
    editing: ServiceListingEntry | null;
  }>({ open: false, editing: null });
  const [serviceForm, setServiceForm] = useState<ServiceFormData>(
    emptyServiceForm(),
  );
  const [serviceFormSaving, setServiceFormSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);

  const [settingsForm, setSettingsForm] = useState({
    organizationName: "",
    tagline: "",
    aboutText: "",
    heroFile: null as File | null,
    heroUrl: "",
  });
  const [settingsSaving, setSettingsSaving] = useState(false);

  useEffect(() => {
    document.title = "Admin Panel \u2014 Helping Hands Support Services";
  }, []);

  useEffect(() => {
    if (settings) {
      setSettingsForm({
        organizationName: settings.organizationName,
        tagline: settings.tagline,
        aboutText: settings.aboutText,
        heroFile: null,
        heroUrl: settings.heroImage?.getDirectURL() ?? "",
      });
    }
  }, [settings]);

  if (isInitializing || adminLoading) {
    return (
      <div
        className="min-h-screen flex items-center justify-center bg-background"
        data-ocid="admin.loading_state"
      >
        <Loader2
          className="w-8 h-8 animate-spin text-primary"
          aria-label="Loading admin panel"
        />
      </div>
    );
  }

  if (!identity) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card
          className="w-full max-w-md shadow-card"
          data-ocid="admin.login.card"
        >
          <CardHeader className="text-center pb-2">
            <div className="w-14 h-14 rounded-full bg-primary mx-auto mb-4 flex items-center justify-center">
              <span className="font-serif text-2xl text-primary-foreground">
                H
              </span>
            </div>
            <CardTitle className="font-serif text-2xl">Admin Login</CardTitle>
            <p className="text-muted-foreground text-sm mt-1">
              Sign in to manage content for Helping Hands Support Services.
            </p>
          </CardHeader>
          <CardContent className="pt-4 space-y-4">
            <Button
              onClick={login}
              disabled={loginStatus === "logging-in"}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-5"
              data-ocid="admin.login.button"
            >
              {loginStatus === "logging-in" ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Signing
                  in...
                </>
              ) : (
                "Sign In with Internet Identity"
              )}
            </Button>
            {loginStatus === "loginError" && (
              <p
                className="text-destructive text-sm text-center"
                role="alert"
                data-ocid="admin.login.error_state"
              >
                Login failed. Please try again.
              </p>
            )}
            <div className="pt-2 text-center">
              <button
                type="button"
                onClick={() => {
                  window.location.hash = "";
                }}
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
                data-ocid="admin.back.button"
              >
                ← Back to website
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (isAdmin === false) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card
          className="w-full max-w-md text-center shadow-card"
          data-ocid="admin.unauthorized.card"
        >
          <CardHeader>
            <CardTitle className="font-serif text-xl">
              Access Restricted
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground text-sm">
              Your account does not have admin access. Please contact the site
              owner.
            </p>
            <Button
              variant="outline"
              onClick={clear}
              className="mr-2"
              data-ocid="admin.logout.button"
            >
              Sign Out
            </Button>
            <Button
              variant="ghost"
              onClick={() => {
                window.location.hash = "";
              }}
              data-ocid="admin.back.button"
            >
              Back to Site
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const openNewService = () => {
    setServiceForm(emptyServiceForm());
    setServiceDialog({ open: true, editing: null });
  };

  const openEditService = (s: ServiceListingEntry) => {
    setServiceForm(serviceToForm(s));
    setServiceDialog({ open: true, editing: s });
  };

  const handleServiceSave = async () => {
    if (!serviceForm.title.trim()) {
      toast.error("Title is required.");
      return;
    }
    setServiceFormSaving(true);
    try {
      const id = serviceDialog.editing?.id ?? crypto.randomUUID();
      const entry = await formToInternal(serviceForm, id);
      if (serviceDialog.editing) {
        await updateService.mutateAsync({ id, entry });
        toast.success("Service updated.");
      } else {
        await createService.mutateAsync(entry);
        toast.success("Service created.");
      }
      setServiceDialog({ open: false, editing: null });
    } catch {
      toast.error("Failed to save service.");
    } finally {
      setServiceFormSaving(false);
    }
  };

  const handleServiceDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deleteService.mutateAsync(deleteTarget);
      toast.success("Service deleted.");
    } catch {
      toast.error("Failed to delete service.");
    } finally {
      setDeleteTarget(null);
    }
  };

  const handleSettingsSave = async () => {
    setSettingsSaving(true);
    try {
      let heroImage: ExternalBlob;
      if (settingsForm.heroFile) {
        const bytes = new Uint8Array(await settingsForm.heroFile.arrayBuffer());
        heroImage = ExternalBlob.fromBytes(bytes);
      } else if (settingsForm.heroUrl) {
        heroImage = ExternalBlob.fromURL(settingsForm.heroUrl);
      } else {
        heroImage = ExternalBlob.fromURL(
          "/assets/generated/hero-support-services.dim_1600x700.jpg",
        );
      }
      await updateSettings.mutateAsync({
        organizationName: settingsForm.organizationName,
        tagline: settingsForm.tagline,
        aboutText: settingsForm.aboutText,
        heroImage,
      });
      toast.success("Site settings saved.");
    } catch {
      toast.error("Failed to save settings.");
    } finally {
      setSettingsSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-muted/30">
      <header className="bg-foreground text-white px-6 py-4 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="sm"
            className="text-white/80 hover:text-white hover:bg-white/10"
            onClick={() => {
              window.location.hash = "";
            }}
            data-ocid="admin.back.button"
          >
            <ArrowLeft className="w-4 h-4 mr-1" aria-hidden="true" /> Back to
            Site
          </Button>
          <h1 className="font-serif text-lg text-white">Admin Panel</h1>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-white/60 text-xs hidden sm:block">
            {identity?.getPrincipal().toString().slice(0, 16)}…
          </span>
          <Button
            variant="ghost"
            size="sm"
            onClick={clear}
            className="text-white/80 hover:text-white hover:bg-white/10"
            data-ocid="admin.logout.button"
          >
            <LogOut className="w-4 h-4 mr-1" aria-hidden="true" /> Sign Out
          </Button>
        </div>
      </header>

      <main className="container mx-auto py-8 px-4" id="admin-main">
        <Tabs defaultValue="services" data-ocid="admin.tabs">
          <TabsList className="mb-6">
            <TabsTrigger value="services" data-ocid="admin.services.tab">
              Services
            </TabsTrigger>
            <TabsTrigger value="contacts" data-ocid="admin.contacts.tab">
              Contact Submissions
            </TabsTrigger>
            <TabsTrigger value="settings" data-ocid="admin.settings.tab">
              Site Settings
            </TabsTrigger>
          </TabsList>

          {/* Services tab */}
          <TabsContent value="services">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-serif text-2xl text-foreground">Services</h2>
              <Button
                onClick={openNewService}
                className="bg-primary hover:bg-primary/90"
                data-ocid="admin.service.add_button"
              >
                <Plus className="w-4 h-4 mr-1" aria-hidden="true" /> Add Service
              </Button>
            </div>

            {servicesLoading ? (
              <div className="space-y-3" data-ocid="services.loading_state">
                {[1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-16 w-full rounded-lg" />
                ))}
              </div>
            ) : services && services.length > 0 ? (
              <div className="rounded-lg border border-border overflow-hidden bg-white">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Order</TableHead>
                      <TableHead>Title</TableHead>
                      <TableHead className="hidden md:table-cell">
                        Short Description
                      </TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[...services]
                      .sort(
                        (a, b) =>
                          Number(a.displayOrder) - Number(b.displayOrder),
                      )
                      .map((service, idx) => (
                        <TableRow
                          key={service.id}
                          data-ocid={`admin.service.row.${idx + 1}`}
                        >
                          <TableCell className="text-muted-foreground text-sm w-16">
                            {String(service.displayOrder)}
                          </TableCell>
                          <TableCell className="font-medium">
                            {service.title}
                          </TableCell>
                          <TableCell className="hidden md:table-cell text-muted-foreground text-sm max-w-xs truncate">
                            {service.shortDescription}
                          </TableCell>
                          <TableCell className="text-right">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => openEditService(service)}
                              aria-label={`Edit ${service.title}`}
                              data-ocid={`admin.service.edit_button.${idx + 1}`}
                            >
                              <Pencil className="w-4 h-4" aria-hidden="true" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => setDeleteTarget(service.id)}
                              className="text-destructive hover:text-destructive"
                              aria-label={`Delete ${service.title}`}
                              data-ocid={`admin.service.delete_button.${idx + 1}`}
                            >
                              <Trash2 className="w-4 h-4" aria-hidden="true" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                  </TableBody>
                </Table>
              </div>
            ) : (
              <div
                className="text-center py-16 text-muted-foreground"
                data-ocid="services.empty_state"
              >
                <p className="mb-4">
                  No services yet. Add your first service to get started.
                </p>
                <Button
                  onClick={openNewService}
                  variant="outline"
                  data-ocid="admin.service.empty.add_button"
                >
                  <Plus className="w-4 h-4 mr-1" /> Add Service
                </Button>
              </div>
            )}
          </TabsContent>

          {/* Contacts tab */}
          <TabsContent value="contacts">
            <h2 className="font-serif text-2xl text-foreground mb-6">
              Contact Submissions
            </h2>

            {contactsLoading ? (
              <div className="space-y-3" data-ocid="contacts.loading_state">
                {[1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-16 w-full rounded-lg" />
                ))}
              </div>
            ) : contacts && contacts.length > 0 ? (
              <div className="rounded-lg border border-border overflow-hidden bg-white">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead className="hidden sm:table-cell">
                        Phone
                      </TableHead>
                      <TableHead className="hidden lg:table-cell">
                        Message
                      </TableHead>
                      <TableHead className="hidden md:table-cell">
                        Date
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[...contacts]
                      .sort((a, b) => Number(b.timestamp) - Number(a.timestamp))
                      .map((c, idx) => (
                        <TableRow
                          key={c.id}
                          data-ocid={`contacts.row.${idx + 1}`}
                        >
                          <TableCell className="font-medium">
                            {c.name}
                          </TableCell>
                          <TableCell className="text-sm">{c.email}</TableCell>
                          <TableCell className="hidden sm:table-cell text-sm text-muted-foreground">
                            {c.phone ?? "—"}
                          </TableCell>
                          <TableCell className="hidden lg:table-cell text-sm text-muted-foreground max-w-xs truncate">
                            {c.message}
                          </TableCell>
                          <TableCell className="hidden md:table-cell text-sm text-muted-foreground">
                            {new Date(Number(c.timestamp)).toLocaleDateString(
                              "en-AU",
                            )}
                          </TableCell>
                        </TableRow>
                      ))}
                  </TableBody>
                </Table>
              </div>
            ) : (
              <div
                className="text-center py-16 text-muted-foreground"
                data-ocid="contacts.empty_state"
              >
                No contact submissions yet.
              </div>
            )}
          </TabsContent>

          {/* Settings tab */}
          <TabsContent value="settings">
            <h2 className="font-serif text-2xl text-foreground mb-6">
              Site Settings
            </h2>

            {settingsLoading ? (
              <div
                className="space-y-4 max-w-2xl"
                data-ocid="settings.loading_state"
              >
                {[1, 2, 3, 4].map((i) => (
                  <Skeleton key={i} className="h-12 w-full rounded-lg" />
                ))}
              </div>
            ) : (
              <div className="max-w-2xl bg-white rounded-xl border border-border p-6 space-y-5 shadow-card">
                <div className="space-y-1.5">
                  <Label htmlFor="settings-org-name">Organisation Name</Label>
                  <Input
                    id="settings-org-name"
                    value={settingsForm.organizationName}
                    onChange={(e) =>
                      setSettingsForm((p) => ({
                        ...p,
                        organizationName: e.target.value,
                      }))
                    }
                    data-ocid="settings.org_name.input"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="settings-tagline">Tagline</Label>
                  <Input
                    id="settings-tagline"
                    value={settingsForm.tagline}
                    onChange={(e) =>
                      setSettingsForm((p) => ({
                        ...p,
                        tagline: e.target.value,
                      }))
                    }
                    data-ocid="settings.tagline.input"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="settings-about">About Text</Label>
                  <Textarea
                    id="settings-about"
                    value={settingsForm.aboutText}
                    onChange={(e) =>
                      setSettingsForm((p) => ({
                        ...p,
                        aboutText: e.target.value,
                      }))
                    }
                    rows={8}
                    data-ocid="settings.about.textarea"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="settings-hero">Hero Image</Label>
                  <Input
                    id="settings-hero"
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0] ?? null;
                      setSettingsForm((p) => ({ ...p, heroFile: file }));
                    }}
                    data-ocid="settings.hero.upload_button"
                  />
                  {settingsForm.heroUrl && !settingsForm.heroFile && (
                    <img
                      src={settingsForm.heroUrl}
                      alt="Current hero banner"
                      className="mt-2 h-28 rounded-lg object-cover"
                    />
                  )}
                </div>
                <Button
                  onClick={handleSettingsSave}
                  disabled={settingsSaving}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground"
                  data-ocid="settings.save_button"
                >
                  {settingsSaving ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />{" "}
                      Saving...
                    </>
                  ) : (
                    "Save Settings"
                  )}
                </Button>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </main>

      {/* Service form dialog */}
      <Dialog
        open={serviceDialog.open}
        onOpenChange={(open) =>
          !open && setServiceDialog({ open: false, editing: null })
        }
      >
        <DialogContent
          className="max-w-xl max-h-[90vh] overflow-y-auto"
          data-ocid="admin.service.dialog"
        >
          <DialogHeader>
            <DialogTitle className="font-serif text-xl">
              {serviceDialog.editing ? "Edit Service" : "Add New Service"}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4 py-2">
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2 space-y-1.5">
                <Label htmlFor="svc-title">
                  Title <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="svc-title"
                  value={serviceForm.title}
                  onChange={(e) =>
                    setServiceForm((p) => ({ ...p, title: e.target.value }))
                  }
                  data-ocid="admin.service.title.input"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="svc-order">Display Order</Label>
                <Input
                  id="svc-order"
                  type="number"
                  min={1}
                  value={serviceForm.displayOrder}
                  onChange={(e) =>
                    setServiceForm((p) => ({
                      ...p,
                      displayOrder: e.target.value,
                    }))
                  }
                  data-ocid="admin.service.order.input"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="svc-video">YouTube Video URL</Label>
                <Input
                  id="svc-video"
                  value={serviceForm.videoUrl}
                  onChange={(e) =>
                    setServiceForm((p) => ({ ...p, videoUrl: e.target.value }))
                  }
                  placeholder="https://www.youtube.com/watch?v=..."
                  data-ocid="admin.service.video.input"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="svc-short">Short Description</Label>
              <Textarea
                id="svc-short"
                value={serviceForm.shortDescription}
                onChange={(e) =>
                  setServiceForm((p) => ({
                    ...p,
                    shortDescription: e.target.value,
                  }))
                }
                rows={2}
                data-ocid="admin.service.short_desc.textarea"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="svc-long">Full Description</Label>
              <Textarea
                id="svc-long"
                value={serviceForm.longDescription}
                onChange={(e) =>
                  setServiceForm((p) => ({
                    ...p,
                    longDescription: e.target.value,
                  }))
                }
                rows={6}
                data-ocid="admin.service.long_desc.textarea"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="svc-photo">Service Photo</Label>
              <Input
                id="svc-photo"
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0] ?? null;
                  setServiceForm((p) => ({ ...p, photoFile: file }));
                }}
                data-ocid="admin.service.photo.upload_button"
              />
              {serviceForm.existingPhotoUrl && !serviceForm.photoFile && (
                <img
                  src={serviceForm.existingPhotoUrl}
                  alt="Current service thumbnail"
                  className="mt-2 h-24 rounded-lg object-cover"
                />
              )}
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setServiceDialog({ open: false, editing: null })}
              data-ocid="admin.service.cancel_button"
            >
              Cancel
            </Button>
            <Button
              onClick={handleServiceSave}
              disabled={serviceFormSaving}
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
              data-ocid="admin.service.save_button"
            >
              {serviceFormSaving ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Saving...
                </>
              ) : (
                "Save"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete confirm */}
      <AlertDialog
        open={!!deleteTarget}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
      >
        <AlertDialogContent data-ocid="admin.service.delete.dialog">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Service?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. The service will be permanently
              removed from your site.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-ocid="admin.service.delete.cancel_button">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleServiceDelete}
              className="bg-destructive hover:bg-destructive/90 text-destructive-foreground"
              data-ocid="admin.service.delete.confirm_button"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
