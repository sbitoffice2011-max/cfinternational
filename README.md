### Category Table

```json

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('categories', function (Blueprint $table) {
            $table->id();
            $table->string('name');        // e.g. Language Testing
            $table->string('slug')->unique();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('categories');
    }
};

```

### Course Table

```json
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('courses', function (Blueprint $table) {
            $table->id();

           
            $table->string('title');
            $table->string('meta_title');
            $table->text('meta_description');
            $table->string('heading');
            $table->longText('description');

            $table->json('features');
            $table->json('details');
            $table->json('type');


            // 🔑 Foreign key instead of string category
            $table->foreignId('category_id')
                  ->constrained()
                  ->cascadeOnDelete();

            $table->boolean('popular')->default(false);
            $table->string('duration');
            $table->string('level');
            $table->string('image');

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('courses');
    }
};

```


### Testimonials Table
```json
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('testimonials', function (Blueprint $table) {
            $table->id();

            // 🔗 relation
            $table->foreignId('course_id')
                  ->constrained()
                  ->cascadeOnDelete();

            // 👤 user info
            $table->string('name');
            $table->string('designation')->nullable();
            $table->string('image')->nullable();

            // 💬 review
            $table->text('review');
            $table->decimal('rating', 2, 1)->default(5.0);

            // 🎯 optional extras
            $table->string('target_score')->nullable();
            $table->boolean('featured')->default(false);

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('testimonials');
    }
};
```

==================================================================================

### Contacts Table

```json
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('contacts', function (Blueprint $table) {
            $table->id();

            $table->string('first_name');
            $table->string('last_name');
            $table->string('email');
            $table->string('phone');

            $table->text('message');

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('contacts');
    }
};
```

==================================================================================

### Galleries Table

```json

Schema::create('galleries', function (Blueprint $table) {
    $table->id();

    $table->string('title');
    $table->string('thumbnail');
    $table->text('description')->nullable();

    $table->json('tags')->nullable();

    $table->date('published_at')->nullable();

    $table->boolean('is_featured')->default(false);

    $table->timestamps();
});
```

==================================================================================

### FAQ Categories Table
```json
Schema::create('faq_categories', function (Blueprint $table) {
    $table->id();
    $table->string('name'); // e.g. IELTS, Visa
    $table->string('slug')->unique(); // e.g. ielts, visa
    $table->text('description')->nullable();
    $table->timestamps();
});
```
### FAQs Table

```json
Schema::create('faqs', function (Blueprint $table) {
    $table->id();
    $table->foreignId('faq_category_id')
          ->constrained()
          ->cascadeOnDelete();

    $table->string('question');
    $table->text('answer');

    $table->integer('order')->default(0); // for sorting
    $table->boolean('is_active')->default(true);

    $table->timestamps();
});
```


==================================================================================


